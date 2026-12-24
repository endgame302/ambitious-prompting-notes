#!/usr/bin/env python3
"""Turn speech into text, offline, in about 100 languages.

  transcribe <YouTube link or media file> [options]

  --lang ur,ar      every language spoken. "ur,ar" is Urdu that quotes Arabic: each stretch of speech is written in its
                    own language. Without it, one language is picked from samples of the whole recording.
  --translate       write English instead
  --model NAME      large-v3 (default) or large-v3-turbo, which is about 3 times faster and less accurate
  --start, --end    only this part, in seconds
  -o NAME           writes NAME.txt, NAME.srt and NAME.json (default: transcript)

Naming the languages matters. Whisper's own language switching picks one language for up to 30 seconds at a time and drops
speech in the other. On a test that alternates Urdu and Arabic it lost about a third of the words; this lost none.

Check names, Quran verses and hadith against a trusted source before publishing them. No model gets them all right.

Needs ffmpeg, faster-whisper and av<19 (av 19 breaks faster-whisper 1.2.1), and yt-dlp for links.
The first use downloads the model: about 3 GB for large-v3, 1.6 GB for large-v3-turbo.
"""
import argparse
import json
import os
import subprocess
import sys
import tempfile
from collections import Counter

from faster_whisper import BatchedInferencePipeline, WhisperModel
from faster_whisper.audio import decode_audio
from faster_whisper.vad import VadOptions, get_speech_timestamps

RATE = 16000          # samples per second, what Whisper expects
WINDOW = 28 * RATE    # Whisper hears 30 seconds at a time


def say(*words):
    print(*words, file=sys.stderr, flush=True)


def load(name):
    return WhisperModel(name, device="cpu", compute_type="int8", cpu_threads=os.cpu_count())


def clock(seconds, srt=False):
    ms = round(seconds * 1000)
    text = f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02}"
    return f"{text},{ms % 1000:03}" if srt else text


def read_audio(source, start, end):
    with tempfile.TemporaryDirectory() as folder:
        if not os.path.exists(source):
            say("downloading the audio")
            subprocess.run(["yt-dlp", "-q", "-f", "ba/b", "-o", f"{folder}/a.%(ext)s", "--", source], check=True)
            source = os.path.join(folder, os.listdir(folder)[0])
        cut = ["-ss", str(start)] + (["-to", str(end)] if end else [])
        wav = f"{folder}/speech.wav"
        subprocess.run(["ffmpeg", "-v", "error", *cut, "-i", source, "-vn", "-ac", "1", "-ar", str(RATE), wav], check=True)
        return decode_audio(wav)


def split_by_language(audio, languages):
    """Cut at pauses, decide each piece's language, then join neighbours that share one."""
    pieces = get_speech_timestamps(
        audio, VadOptions(min_silence_duration_ms=500, max_speech_duration_s=28, speech_pad_ms=200))
    if not pieces:
        sys.exit("No speech found.")
    if len(languages) != 1:
        ear = load("small")

        def odds(piece):
            return dict(ear.detect_language(audio[piece["start"]:piece["end"]])[2])

    if not languages:
        total = Counter()
        for piece in pieces[::max(1, len(pieces) // 12)]:
            total.update(odds(piece))
        languages = [total.most_common(1)[0][0]]
        say("languages heard in samples:", ", ".join(name for name, _ in total.most_common(3)))
    runs = []
    for piece in pieces:
        language = languages[0]
        if len(languages) > 1:
            heard = odds(piece)
            language = max(languages, key=lambda name: heard.get(name, 0))
        last = runs[-1] if runs else None
        if (last and last["lang"] == language and piece["start"] - last["end"] < 2 * RATE
                and piece["end"] - last["start"] < WINDOW):
            last["end"] = piece["end"]
        else:
            runs.append({"start": piece["start"], "end": piece["end"], "lang": language})
    return languages, runs


def save(rows, name):
    rows = sorted(rows, key=lambda row: row["start"])
    with open(name + ".txt", "w", encoding="utf-8") as txt, open(name + ".srt", "w", encoding="utf-8") as srt:
        for number, row in enumerate(rows, 1):
            txt.write(f"[{clock(row['start'])}] ({row['lang']}) {row['text']}\n")
            srt.write(f"{number}\n{clock(row['start'], True)} --> {clock(row['end'], True)}\n{row['text']}\n\n")
    with open(name + ".json", "w", encoding="utf-8") as out:
        json.dump(rows, out, ensure_ascii=False, indent=1)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("source")
    parser.add_argument("--lang", default="")
    parser.add_argument("--translate", action="store_true")
    parser.add_argument("--model", default="large-v3")
    parser.add_argument("--start", type=float, default=0)
    parser.add_argument("--end", type=float)
    parser.add_argument("-o", "--out", default="transcript")
    args = parser.parse_args()
    if args.translate and "turbo" in args.model:
        sys.exit("large-v3-turbo can't translate. Leave out --model.")

    audio = read_audio(args.source, args.start, args.end)
    languages, runs = split_by_language(audio, [name.strip() for name in args.lang.split(",") if name.strip()])
    for name in languages:
        say(f"{name}: {sum(run['end'] - run['start'] for run in runs if run['lang'] == name) / RATE:.0f} s of speech")

    whisper = BatchedInferencePipeline(load(args.model))
    rows = []
    for name in languages:
        clips = [{"start": run["start"] / RATE, "end": run["end"] / RATE} for run in runs if run["lang"] == name]
        if not clips:
            continue
        segments, _ = whisper.transcribe(audio, language=name, clip_timestamps=clips, without_timestamps=False,
                                         task="translate" if args.translate else "transcribe")
        for segment in segments:
            rows.append({"start": segment.start + args.start, "end": segment.end + args.start,
                         "lang": name, "text": segment.text.strip()})
            if len(rows) % 20 == 0:   # keep what's done, in case a long job is cut off
                save(rows, args.out)
                say(name, clock(rows[-1]["end"]))
    save(rows, args.out)
    say(f"wrote {args.out}.txt, {args.out}.srt and {args.out}.json")


if __name__ == "__main__":
    main()
