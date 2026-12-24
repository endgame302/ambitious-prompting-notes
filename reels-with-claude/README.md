# A reel looks expensive because of the brief, not the tool

Archive of the [visual page](https://endgame302.github.io/ambitious-prompting-notes/reels-with-claude/).

- **Video:** [Sorry, But Your Claude Video Looks Boring (here is how to fix them + free skill)](https://www.youtube.com/watch?v=3ELRISn7FUk), Claude Workflows, 23 December 2026, 16:03
- **Free skill:** [claude-cinematic-reels](https://github.com/ClaudeWorkflows/claude-cinematic-reels)

Everything in quotation marks is said or shown in the video. Blocks called **Taking it further** were written for these notes and are not from the video.

Claude doesn’t generate video. It writes a small program that draws every picture, so you can ask for one change and get only that change. This video builds a 19-second reel from an empty folder in seven steps. The work that stays yours is saying exactly what you want, and then exactly what’s wrong.

| You are not multitasking. | You are just switching, again and again. | And every switch costs you your focus. | So pick one thing, and put the rest away. | Finish it, then start the next one. |
|---|---|---|---|---|
| <img src="img/reel-1.webp" width="150" alt="Scene 1"> | <img src="img/reel-2.webp" width="150" alt="Scene 2"> | <img src="img/reel-3.webp" width="150" alt="Scene 3"> | <img src="img/reel-4.webp" width="150" alt="Scene 4"> | <img src="img/reel-5.webp" width="150" alt="Scene 5"> |

*[12:39](https://www.youtube.com/watch?v=3ELRISn7FUk&t=759s) The finished reel: five spoken lines, one scene each, in saffron yellow, ink black and cream.*

## The seven steps

1. **[Words](#start-with-five-short-lines-not-with-pictures):** Ask for three versions of a five-line script. Read them out loud and mix the best parts.
2. **[Scenes](#give-every-line-one-thing-you-could-photograph):** Give each line a real object, a movement, one main colour and one huge word. Make your changes here, while it’s text.
3. **[Photos](#let-claude-find-the-photos-and-be-picky-about-them):** Claude searches Unsplash and shows one numbered sheet. You pick.
4. **[Cut out](#cut-out-every-object-then-give-it-depth):** Claude removes the backgrounds and works out the depth. You check the edges on a bright colour.
5. **[Voice](#record-the-voice-before-anything-moves):** Record all the lines once. Claude lists the moment every word is spoken.
6. **[Build](#build-one-scene-fix-it-then-ask-for-the-rest):** Fix one scene as still pictures until it’s right. Then ask for the other four at that level.
7. **[Sound and export](#add-soft-sounds-export-then-check-it-twice):** A soft sound for each landing, quiet music, a last check by Claude, and one by you.

## Contents

- [Claude writes a program that draws the video](#claude-writes-a-program-that-draws-the-video) (0:00 to 1:35)
- [The same script, made twice, shows what looks expensive](#the-same-script-made-twice-shows-what-looks-expensive) (1:35 to 3:09)
- [Set up once: one skill, two services, one setting](#set-up-once-one-skill-two-services-one-setting) (3:09 to 4:17)
- [Start with five short lines, not with pictures](#start-with-five-short-lines-not-with-pictures) (4:17 to 5:29)
- [Give every line one thing you could photograph](#give-every-line-one-thing-you-could-photograph) (5:29 to 6:46)
- [Let Claude find the photos, and be picky about them](#let-claude-find-the-photos-and-be-picky-about-them) (6:46 to 7:49)
- [Cut out every object, then give it depth](#cut-out-every-object-then-give-it-depth) (7:49 to 8:53)
- [Record the voice before anything moves](#record-the-voice-before-anything-moves) (8:53 to 9:34)
- [Build one scene, fix it, then ask for the rest](#build-one-scene-fix-it-then-ask-for-the-rest) (9:34 to 11:10)
- [Add soft sounds, export, then check it twice](#add-soft-sounds-export-then-check-it-twice) (11:10 to 13:01)
- [Keep the seven steps and change the world](#keep-the-seven-steps-and-change-the-world) (13:01 to 13:48)
- [Or type one sentence and answer two questions](#or-type-one-sentence-and-answer-two-questions) (13:48 to 15:20)
- [The brief does it, and so do the small corrections](#the-brief-does-it-and-so-do-the-small-corrections) (15:20 to 16:03)
- [What went wrong, and the fix](#what-went-wrong-and-the-fix)
- [All the prompts](#all-the-prompts)
- [Checklist](#checklist)
- [Glossary](#glossary)
- [Transcript](#transcript)
- [Sources](#sources)

All 129 slides are on the visual page; this archive shows the main ones.

## Claude writes a program that draws the video

[Watch 0:00 to 1:35](https://www.youtube.com/watch?v=3ELRISn7FUk&t=0s)

[0:00](https://www.youtube.com/watch?v=3ELRISn7FUk&t=0s) · The video opens on four finished reels, all made with Claude Opus 5.6. There was no camera, no editing software and no designer. You don’t write the code either, because Claude does. “You only need to know what to ask for.” That, the narrator says, is the difference between a video that looks cheap and one that looks expensive.

[0:45](https://www.youtube.com/watch?v=3ELRISn7FUk&t=45s) · The first thing to get straight is that Claude is not a video generator. You don’t type a sentence and wait for a clip. Claude “writes a small program that draws your video, one picture at a time”.

A passage on screen, headed In Anthropic’s own words, makes the same point: the model wasn’t trained specifically to produce images or video. “It does so by writing software.”

<img src="img/program.webp" width="600" alt="Code on the left that places a chess king, and the resulting picture on the right">

*[0:54](https://www.youtube.com/watch?v=3ELRISn7FUk&t=54s) The program behind one scene, and the picture it draws.*

<details><summary><b>What the code on screen says</b></summary>

| Line in the program | What it does |
|---|---|
| `say('goal.', …, { cls: 'i', fs: 520 })` | Puts the word ‘goal.’ on screen, in italics, at size 520. The words before it are size 78, so this is the huge word of the scene. |
| `const KL = s2 + 2.12` | Stores one moment: when the king lands. The comment above it says that the king lands on the word ‘goal’. |
| `img('king', { x: 540, y: 1040, w: 330, t: KL, turn: 1.2 … })` | Places the photo of the king, says how wide it is, and tells it to arrive at that moment with a slight turn. |
| `o.y += drop(t, KL)` | Makes the king fall into place, timed to the same moment. |

The code is from the video. The explanations are a reading of it, since the narrator doesn’t go through it line by line.

</details>

[1:00](https://www.youtube.com/watch?v=3ELRISn7FUk&t=60s) · A 30-second reel is about **1,800 pictures**, which is 60 every second. The program knows what belongs in every one of them: which word is showing, where the king stands, how the light falls and where the shadow goes.

<img src="img/frames/011.webp" width="420" alt="The number 1,800 over thousands of tiny frames">

*Every tiny frame behind the number is one of those pictures.*

[1:09](https://www.youtube.com/watch?v=3ELRISn7FUk&t=69s) · That sounds like more work, but it gives you something a video generator can’t: one change at a time. Ask Claude to make the king land a little earlier, and only the king moves. “Everything else stays exactly as it was.”

<img src="img/frames/013.webp" width="420" alt="Two copies of the chess king scene, before and after, with only the king’s timing changed">

*The same scene twice. Only the moment of landing is different.*

[1:22](https://www.youtube.com/watch?v=3ELRISn7FUk&t=82s) · So treat Claude as a motion designer who sits next to you. It’s fast and it’s patient, “but it still needs a good brief and honest feedback”. The rest of the video is about doing those two things well.

<img src="img/frames/015.webp" width="420" alt="A designer’s chair with Claude’s logo, beside the words a good brief and honest feedback">

*The designer’s chair is Claude’s. The two notes are your job.*

### Taking it further: Ask for changes a program can make

<img src="img/frames/012.webp" width="420" alt="A finished scene with labels pointing to the word, the king, the light and the shadow">

*Four things you can change on their own.*

Because the reel is a program, each object has a position, a size and a time, and each of those can be changed on its own. That gives you a quick test for any request: could it be carried out by changing a few of those values?

- ‘Land on the word goal’, ‘start a third of a second earlier’ and ‘make the statue a fifth bigger’ all pass.
- ‘More premium’ doesn’t. Claude has to guess which values you mean.
- Before a big change, ask Claude to keep a copy of the version you like. A program is easy to go back to if the old one still exists.

## The same script, made twice, shows what looks expensive

[Watch 1:35 to 3:09](https://www.youtube.com/watch?v=3ELRISn7FUk&t=95s)

[1:35](https://www.youtube.com/watch?v=3ELRISn7FUk&t=95s) · Before building anything, the narrator shows a mistake of their own, to save you the time. The first version of the statue reel looks nice for a moment. Then you notice that “it’s the same statue on the same background the whole way through”.

[1:56](https://www.youtube.com/watch?v=3ELRISn7FUk&t=116s) · The second version has the same voice and the same words, but every few seconds “you are somewhere new with something new to look at”.

| | There is one prompting habit almost nobody teaches | Most people give Claude an order and leave it guessing | The best answers start with a question | Add one line to your prompt | Now Claude knows |
|---|---|---|---|---|---|
| **Version 1** | <img src="img/v1-1.webp" width="130" alt="Version 1, line 1"> | <img src="img/v1-2.webp" width="130" alt="Version 1, line 2"> | <img src="img/v1-3.webp" width="130" alt="Version 1, line 3"> | <img src="img/v1-4.webp" width="130" alt="Version 1, line 4"> | <img src="img/v1-5.webp" width="130" alt="Version 1, line 5"> |
| **Version 2** | <img src="img/v2-1.webp" width="130" alt="Version 2, line 1"> | <img src="img/v2-2.webp" width="130" alt="Version 2, line 2"> | <img src="img/v2-3.webp" width="130" alt="Version 2, line 3"> | <img src="img/v2-4.webp" width="130" alt="Version 2, line 4"> | <img src="img/v2-5.webp" width="130" alt="Version 2, line 5"> |

*[1:42](https://www.youtube.com/watch?v=3ELRISn7FUk&t=102s) Top row, version 1. Bottom row, version 2. Same voice, same script.*

[2:06](https://www.youtube.com/watch?v=3ELRISn7FUk&t=126s) · With the two side by side, five differences stood out. Every reel since then has followed them.

1. **A new idea gets a new picture.** Every line gets its own scene, “so the picture changes when the idea changes”. [2:15](https://www.youtube.com/watch?v=3ELRISn7FUk&t=135s)

   <img src="img/frames/020.webp" width="420" alt="Six scenes from one reel, all different">

2. **One colour leads.** Each scene has one main colour, plus black or cream. “That is what makes it feel designed instead of decorated.” [2:22](https://www.youtube.com/watch?v=3ELRISn7FUk&t=142s)

   <img src="img/frames/021.webp" width="420" alt="Five scenes with their colours below: orange, lilac, red, green and blue, each with black and cream">

3. **Photograph it, don’t draw it.** The objects are real photographs, cut out from their backgrounds. A real chess king “has scratches and shadows that a drawing doesn’t have”. [2:33](https://www.youtube.com/watch?v=3ELRISn7FUk&t=153s)

   <img src="img/frames/022.webp" width="420" alt="A photo of a chess king, the king cut out, and a flat drawing of it">

4. **Put things in front and behind.** Some things sit in front of the words and some sit behind them, “and the light moves across them slowly”. [2:45](https://www.youtube.com/watch?v=3ELRISn7FUk&t=165s)

   <img src="img/frames/023.webp" width="420" alt="A scene pulled apart: a statue behind, the word goal in the middle, a chess king in front">

5. **Everything arrives on its word.** Each word appears at the moment you hear it, “and each object lands on the word it belongs to”. [2:54](https://www.youtube.com/watch?v=3ELRISn7FUk&t=174s)

   <img src="img/frames/024.webp" width="420" alt="A sound wave with words placed along it, and a king landing on the word lands">

[3:03](https://www.youtube.com/watch?v=3ELRISn7FUk&t=183s) · The rest of the video works through the five, one after the other. This is where each one gets decided:

| Rule | Decided in | What to look for |
|---|---|---|
| One line, one scene | [Step 1](#start-with-five-short-lines-not-with-pictures) and [step 2](#give-every-line-one-thing-you-could-photograph) | Five lines give five scenes. If two lines share a picture, one of them needs a new object. |
| One main colour | [Step 2](#give-every-line-one-thing-you-could-photograph) | Name your colours in the planning prompt, so nothing arrives in the wrong one. |
| Real photographs | [Step 3](#let-claude-find-the-photos-and-be-picky-about-them) | Whole object, plain background, light from one side. |
| Depth | [Step 4](#cut-out-every-object-then-give-it-depth) | The cut-out lets things overlap the words. The depth map lets the light move. |
| Timing | [Step 5](#record-the-voice-before-anything-moves) and [step 6](#build-one-scene-fix-it-then-ask-for-the-rest) | The list of word times. Every landing uses it. |

### Taking it further: Five pauses will tell you whether a reel was planned

The rules work on somebody else’s reel as well as your own. Pause it at five random moments and ask:

- Are these five different places, or one place with different words on it?
- How many colours can you count in one frame, leaving out black and cream?
- Could the main object be swapped for an icon without losing anything? Then it isn’t doing much.
- Does anything pass in front of the words, or behind them?
- With your eyes shut, can you tell when something lands? The sound and the word should tell you.

The first version of the statue reel fails the first question and does well on most of the others, which may be why the problem only showed once the two were side by side.

## Set up once: one skill, two services, one setting

[Watch 3:09 to 4:17](https://www.youtube.com/watch?v=3ELRISn7FUk&t=189s)

[3:14](https://www.youtube.com/watch?v=3ELRISn7FUk&t=194s) · You don’t need special software. “The normal Claude app is enough in your browser or on your computer.” The video’s description adds one condition: a paid Claude plan.

1. **Download the free skill** from the description: [claude-cinematic-reels on GitHub](https://github.com/ClaudeWorkflows/claude-cinematic-reels). A skill is a set of instructions that Claude reads before it starts working, and this one holds everything the narrator learned while making these reels. [3:21](https://www.youtube.com/watch?v=3ELRISn7FUk&t=201s)
2. **Add it to Claude.** Open **Plugins** in the sidebar, click **Add**, choose **Upload plugin**, and pick the file you downloaded. That’s the whole installation. [3:34](https://www.youtube.com/watch?v=3ELRISn7FUk&t=214s)
3. **Connect two services:** [Unsplash](https://claude.com/marketplace/plugins/unsplash) for free photos and [Epidemic Sound](https://www.epidemicsound.com) for music. You connect each one once, and after that Claude uses them by itself. [3:44](https://www.youtube.com/watch?v=3ELRISn7FUk&t=224s)
4. **Change one setting.** In **Settings**, then **Capabilities**, let Claude use the internet while it makes files. That’s how the photos and the music get into your video. Allow these two websites: `images.unsplash.com` and `audiocdn.epidemicsound.com`. [3:58](https://www.youtube.com/watch?v=3ELRISn7FUk&t=238s)
5. **Pick Opus 5.6** as the model. The narrator’s own screen shows it running with medium effort. [4:07](https://www.youtube.com/watch?v=3ELRISn7FUk&t=247s)

<img src="img/frames/030.webp" width="600" alt="Claude’s Plugins page with the reel-maker skill installed">

*[3:41](https://www.youtube.com/watch?v=3ELRISn7FUk&t=221s) After uploading, the skill is ready in every chat.*

<img src="img/frames/032.webp" width="600" alt="The Capabilities setting with internet access switched on and two allowed websites">

*[4:03](https://www.youtube.com/watch?v=3ELRISn7FUk&t=243s) Both websites allowed under Capabilities.*

[4:10](https://www.youtube.com/watch?v=3ELRISn7FUk&t=250s) · The narrator types in Claude Code because its text is bigger on screen. “Everything works the same way in the normal app.”

| What you use | What it costs |
|---|---|
| Claude | A paid plan (from the description) |
| The reel skill | Free |
| Unsplash photos | Free, and usable in commercial videos |
| Epidemic Sound music | Needs its own plan. The free way round is a song you already have. |
| Your voice | A phone and a quiet room, or any voice tool |

### Taking it further: Read a skill before you install it

A skill is instructions that Claude will follow, and it can come with scripts. Treat one from the internet like any download: open the folder first and read the main file, which is plain text. These notes don’t review what this skill contains.

The names differ, so don’t be thrown: the file in the video is called `reel-maker.zip`, while the link in the description goes to a project called `claude-cinematic-reels`.

## Start with five short lines, not with pictures

**Step 1 of 7** · [Watch 4:17 to 5:29](https://www.youtube.com/watch?v=3ELRISn7FUk&t=257s)

<img src="img/open-1.webp" width="600" alt="Five statues in a row on a cream background">

*[4:34](https://www.youtube.com/watch?v=3ELRISn7FUk&t=274s) Everybody has felt this one, so nobody needs it explained.*

[4:20](https://www.youtube.com/watch?v=3ELRISn7FUk&t=260s) · Start with words. “A good reel is one idea told in about five short lines.” The idea here is that doing one thing at a time beats doing everything at once. Everybody knows that feeling, so the reel doesn’t have to explain it.

**Step 1: Words** ([4:38](https://www.youtube.com/watch?v=3ELRISn7FUk&t=278s))

```text
Write a 20 second reel about [topic]. Five spoken lines, under twelve words each. Line one should make people recognize themselves. The last line should tell them what to do. Give me three versions.
```

[4:39](https://www.youtube.com/watch?v=3ELRISn7FUk&t=279s) · Every part of that prompt has a job:

| What it asks for | What it’s for |
|---|---|
| Five spoken lines | One idea, told quickly. Each line becomes a scene in step 2. |
| Under twelve words each | Short enough to say in one breath. |
| Line one makes people recognize themselves | They stay because it’s about them. |
| The last line tells them what to do | The reel ends with something to act on. |
| Three versions | Always. You compare, then take the best parts of each. |

*The asks are from the video. Some of the reasons are filled in by these notes.*

[4:52](https://www.youtube.com/watch?v=3ELRISn7FUk&t=292s) · Claude’s three versions are on screen for a few seconds. Here they are in full:

**Version 1: The phone**

1. You picked up your phone and forgot why.
2. So you checked three other things instead.
3. Each switch leaves a bit of your attention behind.
4. By evening you’re exhausted, and nothing is actually finished.
5. Pick one thing. Put the phone in another room. Start.

**Version 2: Caught you**

1. You’re watching this while you’re supposed to be doing something else.
2. That something else has been open since this morning.
3. It isn’t hard. It just never gets you alone.
4. Give it twenty minutes and it’s probably done.
5. So close this app and go finish it.

**Version 3: The cold tea**

1. You reheated the same cup of tea three times today.
2. You started an email, a wash, and a phone call.
3. All three are still waiting for you.
4. The tea only needed five minutes. So did the email.
5. Tonight, choose one. Finish it before you touch the next.

Claude also gave its own view: “Each runs 43 to 46 words, which fits 20 seconds at a calm pace with a short pause between lines.”

It preferred **version 2**, because “its first line is true of almost everyone at the moment they hear it, and the last line is something they can do right away. The tradeoff is that it sends people off the app, so if you want saves and rewatches, choose Version 3. It’s also the most visual, with the cup, the laundry and the phone all easy to show on screen.”

[4:56](https://www.youtube.com/watch?v=3ELRISn7FUk&t=296s) · Read all three out loud before you choose. That is the real test. “If I run out of breath, the line is too long.”

[5:01](https://www.youtube.com/watch?v=3ELRISn7FUk&t=301s) · The narrator mixed the best parts into these five lines:

1. **You are not multitasking.** (the problem)
2. **You are just switching, again and again.** (the problem)
3. **And every switch costs you your focus.** (why)
4. **So pick one thing, and put the rest away.** (what to do)
5. **Finish it, then start the next one.** (what to do)

[5:18](https://www.youtube.com/watch?v=3ELRISn7FUk&t=318s) · Look at how it moves. It names the problem, shows you why it matters, and then gives you something to do. “When your lines do that, half the reel is already finished.”

### Taking it further: Build from the parts of all three versions

None of the three was used as it was. The final lines echo version 1 (‘Each switch leaves a bit of your attention behind’, ‘Pick one thing’) and the end of version 3 (‘Finish it before you touch the next’).

They also got shorter. Claude’s versions run 43 to 46 words. The final script has **34 words** for a 19-second reel, which leaves room for pauses and lets the pictures do some of the talking.

If you only ever pick the best version whole, you miss the better script you could have put together from all three.

## Give every line one thing you could photograph

**Step 2 of 7** · [Watch 5:29 to 6:46](https://www.youtube.com/watch?v=3ELRISn7FUk&t=329s)

<img src="img/open-2.webp" width="600" alt="Five empty frames with question marks, one above each line of the script">

*[5:38](https://www.youtube.com/watch?v=3ELRISn7FUk&t=338s) Five lines, five scenes to fill.*

[5:34](https://www.youtube.com/watch?v=3ELRISn7FUk&t=334s) · Five lines need five scenes. For each line, ask one question: **“What could I photograph that means this?”**

[5:41](https://www.youtube.com/watch?v=3ELRISn7FUk&t=341s) · Take line one. You could write the word multitasking on the screen, but that’s boring. A statue with a phone, a clock and a coffee cup flying around its head “says it in 1 second”.

<img src="img/boring.webp" width="600" alt="A purple gradient card with four icons and the word Multitasking, crossed out">

*[5:45](https://www.youtube.com/watch?v=3ELRISn7FUk&t=345s) The word on a gradient, with icons.*

<img src="img/statue.webp" width="600" alt="A marble head on yellow with a telephone, an alarm clock and a cup around it">

*[5:49](https://www.youtube.com/watch?v=3ELRISn7FUk&t=349s) The same line as something you can photograph.*

[5:56](https://www.youtube.com/watch?v=3ELRISn7FUk&t=356s) · The planning prompt asks for four answers per scene: the real object, what moves, one main colour, and the single word that should be huge.

<img src="img/four-questions.webp" width="600" alt="Four cards: the real object, what moves, one main color, one huge word">

*[5:59](https://www.youtube.com/watch?v=3ELRISn7FUk&t=359s) What every scene in the plan has to answer.*

**Step 2: Scenes** ([5:56](https://www.youtube.com/watch?v=3ELRISn7FUk&t=356s))

```text
Plan one scene for each line. For every scene give me the real object that stands for the idea, what moves, one main color, and the single word that should be huge. No icons, no stock office people. Use only [color], [color] and [color].
```

[6:08](https://www.youtube.com/watch?v=3ELRISn7FUk&t=368s) · The last part of the prompt says what you don’t want, and it matters as much as the rest. Leave it out and “you’ll often get icons and blue gradients”, which is the look this whole method is trying to avoid.

<img src="img/frames/046.webp" width="420" alt="The purple icon card crossed out, with the words Not this look">

*What you get without the ‘don’t’ list.*

### The plan, and what it became

| Scene | Line | Object | What moves | Main colour | Huge word |
|---|---|---|---|---|---|
| <img src="img/scene-1a.webp" width="80" alt="A cup and a phone pass in front of the statue"> <img src="img/scene-1b.webp" width="80" alt="A notebook and a clock pass in front of the statue"> | You are not multitasking. | A statue’s head, with a phone, a clock and a coffee cup around it | They fly in circles around the head | Saffron yellow | multitasking |
| <img src="img/scene-2a.webp" width="80" alt="The switch lit, lever to the right"> <img src="img/scene-2b.webp" width="80" alt="The switch dark, lever to the left"> | You are just switching, again and again. | An old metal toggle light switch, very close up | The lever snaps on “switching” and on each “again”; the light on it cuts out and returns | Ink black | switching |
| <img src="img/scene-3a.webp" width="80" alt="The word focus, blurred"> <img src="img/scene-3b.webp" width="80" alt="The word focus, sharp under the glass"> | And every switch costs you your focus. | A brass magnifying glass, toned black and cream | It glides in and stops where “focus” lands sharp; then it slides away and the word blurs | Cream | focus |
| <img src="img/scene-4a.webp" width="80" alt="Phone, clock, notebook and cup on black"> <img src="img/scene-4b.webp" width="80" alt="The orange alone in warm light"> | So pick one thing, and put the rest away. | One whole orange, among the four objects from scene 1 | The orange drops in on “one”; the others slide off into the dark on “away” | Ink black, so the orange is the only bright thing on screen | one |
| <img src="img/scene-5a.webp" width="80" alt="A strip of peel on a cream circle"> <img src="img/scene-5b.webp" width="80" alt="The peel moved aside with a new orange next to it"> | Finish it, then start the next one. | A strip of orange peel, then a new orange | The peel drops in, then moves over as the next orange arrives | Saffron yellow | Finish |

*The video shows Claude’s written plan for lines two, three and four, copied here word for word. Lines one and five are described from the narration and the finished reel.*

[6:27](https://www.youtube.com/watch?v=3ELRISn7FUk&t=387s) · The first plan had a mistake in it. For line four Claude suggested **a red apple**, and red isn’t one of the colours. Asked to stay with yellow, black and cream, it chose an orange. Its note on screen reads: “Red is gone, so the apple is now an orange, color-corrected to saffron.” The scene also went from cream to ink black, which makes the orange the only bright thing in it.

<img src="img/frames/048.webp" width="420" alt="The first plan with the red apple, the three allowed colours, and the orange that replaced it">

*The first plan at the top, and its replacement below.*

[6:36](https://www.youtube.com/watch?v=3ELRISn7FUk&t=396s) · Make your changes here, while the plan is still text. “Changing a sentence takes seconds, and changing a finished scene takes much longer.”

<img src="img/frames/049.webp" width="420" alt="A scene written on a card with coffee cup crossed out and a bag written in">

*At this stage, a change is one crossed-out word.*

### Taking it further: Choose objects that already do something

<img src="img/scene-2a.webp" width="200" alt="The switch lit, lever to the right"> <img src="img/scene-3b.webp" width="200" alt="The word focus, sharp under the glass"> <img src="img/scene-4b.webp" width="200" alt="The orange alone in warm light">

The objects that work best here have an action built in, and the action is the meaning. A switch snaps back and forth, which is what switching attention feels like. A magnifying glass brings a word into focus. An orange stays while everything else slides away.

The verb in your line often names the movement for you: switch, focus, pick, finish. If a line has no verb you could film, rewrite the line before you look for an object.

**When no object comes to mind** (from these notes)

```text
For line [three], give me five real objects that could stand for it, and say what each one could do on screen. Nothing you would find in an icon set.
```

## Let Claude find the photos, and be picky about them

**Step 3 of 7** · [Watch 6:46 to 7:49](https://www.youtube.com/watch?v=3ELRISn7FUk&t=406s)

<img src="img/open-3.webp" width="600" alt="Five statue photos numbered one to five, with number two ticked">

*[7:08](https://www.youtube.com/watch?v=3ELRISn7FUk&t=428s) Claude’s numbered sheet, with one photo chosen.*

[6:49](https://www.youtube.com/watch?v=3ELRISn7FUk&t=409s) · The plan tells you which objects you need. You could search for each photo yourself, but Claude is connected to Unsplash, where the photos are free and can be used in commercial videos.

[7:03](https://www.youtube.com/watch?v=3ELRISn7FUk&t=423s) · Claude searches for every object and puts the best photos on **one numbered sheet**. You look at the sheet and say which ones you like. On screen, the whole reply is “I like number 2.”

**Step 3: Photos** ([7:03](https://www.youtube.com/watch?v=3ELRISn7FUk&t=423s))

```text
Find a photo for every object in the plan on Unsplash. The whole object should be in the picture, on a plain background, with light from one side. Show me the best ones on one sheet with numbers.
```

[7:12](https://www.youtube.com/watch?v=3ELRISn7FUk&t=432s) · Not every photo works. Check each one for three things:

| **The whole object** | **A plain background** | **Light from one side** |
|---|---|---|
| <img src="img/photo-1.webp" width="260" alt="A telephone cropped too tightly, and a whole telephone"> | <img src="img/photo-2.webp" width="260" alt="A statue in front of leaves, and a microphone on plain blue"> | <img src="img/photo-3.webp" width="260" alt="An evenly lit crystal, and a stone head lit from one side"> |
| In the picture “with nothing cut off”. | So Claude can tell the object from what’s behind it. | “Because that light is what makes it look solid later.” |

[7:28](https://www.youtube.com/watch?v=3ELRISn7FUk&t=448s) · Claude then downloads your choices in full quality. “I didn’t open a single website and I didn’t save or crop anything.”

[7:38](https://www.youtube.com/watch?v=3ELRISn7FUk&t=458s) · One warning: stay away from logos, famous products and well-known trophies. The narrator nearly used a gold trophy that “turned out to be the World Cup”, and chose a plain one instead.

<img src="img/frames/058.webp" width="420" alt="A plain gold trophy beside the list logos, famous products, well-known trophies">

*The plain trophy that took its place.*

### Taking it further: Depth needs a photo with a light side and a dark side

The next step makes a flat photo look solid by moving light across it. That only convinces if the photo already has a bright side and a dark side. An evenly lit photo, like the crystal in the third pair, gives nothing to work with.

On the trophy: a free photo licence covers the photograph. It doesn’t cover rights in the thing photographed, such as a logo or a famous design. If you would need to name the owner to describe the object, pick another one.

## Cut out every object, then give it depth

**Step 4 of 7** · [Watch 7:49 to 8:53](https://www.youtube.com/watch?v=3ELRISn7FUk&t=469s)

<img src="img/open-4.webp" width="600" alt="A marble head, a telephone and an alarm clock, cut out on lilac">

*[7:53](https://www.youtube.com/watch?v=3ELRISn7FUk&t=473s) Flat photos, turned into objects that can move.*

[7:53](https://www.youtube.com/watch?v=3ELRISn7FUk&t=473s) · So far these are flat photos. They need to feel like “real objects that we can move around”, and Claude gets them there by itself, in two passes.

### First pass: cut it out

[8:02](https://www.youtube.com/watch?v=3ELRISn7FUk&t=482s) · Claude finds the object and removes the background. Then it shows every cut-out on a bright colour, “because that’s where bad edges show up”.

<img src="img/edges.webp" width="600" alt="All nine cut-out objects on a bright green background">

*[8:06](https://www.youtube.com/watch?v=3ELRISn7FUk&t=486s) Everything in the reel on one bright background.*

**Step 4: Cut out** ([8:02](https://www.youtube.com/watch?v=3ELRISn7FUk&t=482s))

```text
Cut out every photo. Show me all of them on one bright background so I can check the edges.
```

[8:12](https://www.youtube.com/watch?v=3ELRISn7FUk&t=492s) · This envelope from an earlier reel went wrong. Only the red seal was left, because to Claude the seal looked like the object and the paper looked like the background.

<img src="img/envelope-wrong.webp" width="600" alt="A sealed envelope and a cut-out where only the wax seal is left">

*[8:17](https://www.youtube.com/watch?v=3ELRISn7FUk&t=497s) Wrong: the paper was taken for background.*

<img src="img/envelope-right.webp" width="600" alt="The same envelope with a complete cut-out">

*[8:31](https://www.youtube.com/watch?v=3ELRISn7FUk&t=511s) Right, after one sentence.*

[8:25](https://www.youtube.com/watch?v=3ELRISn7FUk&t=505s) · The fix is to tell Claude what’s missing:

**Step 4: Fix a bad cut-out** ([8:28](https://www.youtube.com/watch?v=3ELRISn7FUk&t=508s))

```text
Keep the whole envelope, not only the seal.
```

### Second pass: find the depth

[8:33](https://www.youtube.com/watch?v=3ELRISn7FUk&t=513s) · In the second pass, the narrator’s favourite, Claude works out which parts of the photo are close to you and which are far away. It saves that as a black and white picture. “White is near and black is far.”

<img src="img/frames/064.webp" width="600" alt="A statue with labels far away and close to you, beside its black and white depth map">

*[8:35](https://www.youtube.com/watch?v=3ELRISn7FUk&t=515s) The shoulder is near, the head is further back.*

<img src="img/frames/065.webp" width="600" alt="The statue lit from one side with the words the light travels, the statue turns">

*[8:46](https://www.youtube.com/watch?v=3ELRISn7FUk&t=526s) What the map makes possible.*

[8:46](https://www.youtube.com/watch?v=3ELRISn7FUk&t=526s) · With that picture the light can travel across the face and the statue can turn a little, “even though it’s still just one photo”.

### Taking it further: Check the holes, the thin parts and the dark edges

- **Holes.** Look inside handles, between fingers and through loops. The background should be gone there too.
- **Thin parts.** Wires, cords and stems are the first to disappear. The telephone’s cord in this reel is a good one to look at.
- **A pale outline.** A thin light edge around a dark object shows up badly on a dark scene, and two of the five scenes here are ink black.
- **The depth map.** Ask to see it. The part nearest you should be the whitest. If a nose is darker than an ear, say so.

**When a cut-out looks wrong** (from these notes)

```text
In cut-out [number], [the handle] is missing. Go back to the original photo and keep [the whole cup, including the handle]. Show it again on the bright background. Leave the other cut-outs as they are.
```

## Record the voice before anything moves

**Step 5 of 7** · [Watch 8:53 to 9:34](https://www.youtube.com/watch?v=3ELRISn7FUk&t=533s)

<img src="img/open-5.webp" width="600" alt="A microphone beside the words all the lines, in one go, in a quiet room">

*[9:04](https://www.youtube.com/watch?v=3ELRISn7FUk&t=544s) One recording is all Claude needs.*

[8:57](https://www.youtube.com/watch?v=3ELRISn7FUk&t=537s) · Record the voice before you animate anything, “because the voice decides when everything happens”.

[9:04](https://www.youtube.com/watch?v=3ELRISn7FUk&t=544s) · Read all the lines into your phone **in one go, in a quiet room**, and give Claude that one recording. It cuts the recording into lines by itself. On screen they become five files, 1.mp3 to 5.mp3. If you don’t like your own voice, any voice tool works too.

**Step 5: Voice** ([9:11](https://www.youtube.com/watch?v=3ELRISn7FUk&t=551s))

```text
Here is one recording with all the lines. Cut it into lines, find the exact time of every word, and show me the list.
```

[9:19](https://www.youtube.com/watch?v=3ELRISn7FUk&t=559s) · Claude listens and writes down the moment each word is spoken. It’s only a list of words and times, but from then on nobody has to guess. “When the voice says focus, the word focus appears.”

<img src="img/frames/071.webp" width="600" alt="A list of words and times: And 0.13, every 0.34, switch 0.71, costs 1.36, you 1.75, your 1.91, focus 2.02 seconds">

*[9:24](https://www.youtube.com/watch?v=3ELRISn7FUk&t=564s) The list for line three. The word focus starts 2.02 seconds in.*

<img src="img/frames/072.webp" width="600" alt="A sound wave above the word focus in large italics">

*[9:30](https://www.youtube.com/watch?v=3ELRISn7FUk&t=570s) The word arrives exactly when the voice reaches it.*

### Taking it further: Leave a second of silence between lines

- The silence gives Claude an obvious place to cut, and it costs you nothing, since pauses can be shortened later.
- If one line goes wrong, say it again and keep recording. Tell Claude to use the last take of each line.
- If you record again later, ask for a new list of word times. Every movement in the reel is tied to the old one.

At 60 pictures a second, 2.02 seconds is about the 121st picture of that line. That is how exact the list lets Claude be.

## Build one scene, fix it, then ask for the rest

**Step 6 of 7** · [Watch 9:34 to 11:10](https://www.youtube.com/watch?v=3ELRISn7FUk&t=574s)

<img src="img/open-6.webp" width="600" alt="Six still frames of scene one side by side">

*[9:51](https://www.youtube.com/watch?v=3ELRISn7FUk&t=591s) Scene one as six stills. You can follow the objects without making a video.*

[9:37](https://www.youtube.com/watch?v=3ELRISn7FUk&t=577s) · The words, the plan, the photos and the voice are ready. Don’t ask for the whole reel yet. “Ask for one scene.”

[9:48](https://www.youtube.com/watch?v=3ELRISn7FUk&t=588s) · Ask for it as **still frames**. They are ready in seconds, while a finished video takes minutes, “and most problems are easy to see in a still”.

**Step 6: Build one scene** ([9:46](https://www.youtube.com/watch?v=3ELRISn7FUk&t=586s))

```text
Build scene one only. Follow the plan and the word times. Then show me six still frames from it, side by side.
```

[9:51](https://www.youtube.com/watch?v=3ELRISn7FUk&t=591s) · The message typed in the video leaves out the middle sentence, about following the plan and the word times. The version above, from the description, is the safer one.

### How to give feedback that works

[9:58](https://www.youtube.com/watch?v=3ELRISn7FUk&t=598s) · The first attempt already works as an idea. But the big word nearly touches both edges, and “it doesn’t feel connected to the statue”.

[10:08](https://www.youtube.com/watch?v=3ELRISn7FUk&t=608s) · This is where most people write ‘make it better’, “and Claude has to guess what better means”. A useful correction has three parts:

1. **Say what you see:** the word touches both edges
2. **Say where you see it:** in the first scene
3. **Keep everything else:** the same

<img src="img/first-try.webp" width="260" alt="Scene one with the word multitasking touching both edges and a small statue"> <img src="img/second-try.webp" width="260" alt="Scene one with room around the word and a larger statue">

*[10:00](https://www.youtube.com/watch?v=3ELRISn7FUk&t=600s) First attempt. The word is too wide and the statue feels far away.*

*[10:23](https://www.youtube.com/watch?v=3ELRISn7FUk&t=623s) After one message. The word has room, and the two belong together.*

**Step 6: Feedback that works** ([10:15](https://www.youtube.com/watch?v=3ELRISn7FUk&t=615s))

```text
In frame [three] the [clock] covers [the letter t]. Move it to [the left of the face]. Keep everything else the same.
```

[10:31](https://www.youtube.com/watch?v=3ELRISn7FUk&t=631s) · One message made that difference. “That came from being specific, not from a magic prompt.”

### Then the other four

[10:36](https://www.youtube.com/watch?v=3ELRISn7FUk&t=636s) · Once the first scene looks right, the other four are much easier, because Claude now “has an example to follow”.

**Step 6: Build the other scenes** ([10:36](https://www.youtube.com/watch?v=3ELRISn7FUk&t=636s))

```text
Scene one is the standard. Build the other four at that level, each with its own objects and movement. Then check every frame for overlaps before you show me.
```

<img src="img/five-scenes.webp" width="600" alt="All five scenes of the reel side by side">

*[10:43](https://www.youtube.com/watch?v=3ELRISn7FUk&t=643s) All five scenes, ready to be checked.*

[10:46](https://www.youtube.com/watch?v=3ELRISn7FUk&t=646s) · Go through each scene with the same three questions:

1. **Is anything covering the words?**
2. **Is anything cut off?**
3. **Is there a moment where nothing happens?**

[10:55](https://www.youtube.com/watch?v=3ELRISn7FUk&t=655s) · That turned up one more problem, in the third scene. The word focus was sharp before the glass arrived, “so there was nothing left to discover”.

<img src="img/focus-before.webp" width="260" alt="The word focus is already sharp while the magnifying glass is still at the edge"> <img src="img/focus-after.webp" width="260" alt="The word focus is blurred while the magnifying glass passes over it">

*[10:58](https://www.youtube.com/watch?v=3ELRISn7FUk&t=658s) Before. You can read the word too early, so the glass has nothing to do.*

*[11:06](https://www.youtube.com/watch?v=3ELRISn7FUk&t=666s) After. It stays blurred until the voice says it.*

**Step 6: Fix a moment that gives itself away** ([11:04](https://www.youtube.com/watch?v=3ELRISn7FUk&t=664s))

```text
Keep the word focus blurry until the voice says it.
```

### Taking it further: Describe the picture, not the feeling

<img src="img/frames/076.webp" width="420" alt="The message Make it better, crossed out, above the words Claude has to guess">

*The message to avoid.*

You will often know something is off before you know what. Pause on the moment that bothers you and describe only what is in the picture. The last part is the one people forget: without ‘keep everything else the same’, Claude may tidy up things you already liked. The examples below are made up to show the pattern.

| What you feel | What you could write |
|---|---|
| ‘Make it better’ | In scene one the word touches both edges. Make it a fifth smaller and move the statue up until they almost meet. Keep everything else the same. |
| ‘It feels empty’ | In scene four nothing moves between the word one and the word away. Let the orange roll slowly during that time. Keep everything else the same. |
| ‘It’s too busy’ | In scene one there are four objects in front of the face. Never show more than two at once in front of it. Keep everything else the same. |
| ‘The ending is weak’ | In scene five the last two words appear with everything else. Hold them back until the voice says them, then keep the picture still for half a second. |

## Add soft sounds, export, then check it twice

**Step 7 of 7** · [Watch 11:10 to 13:01](https://www.youtube.com/watch?v=3ELRISn7FUk&t=670s)

<img src="img/open-7.webp" width="600" alt="Two sound waves: a tall one for the voice and a small one for the music">

*[11:44](https://www.youtube.com/watch?v=3ELRISn7FUk&t=704s) The voice leads. The music stays well below it.*

[11:14](https://www.youtube.com/watch?v=3ELRISn7FUk&t=674s) · The chess king scene plays twice, first silent and then with sound. It’s the same picture, “but the second one feels real”, because every time something lands, you hear it. This is one to [hear for yourself](https://www.youtube.com/watch?v=3ELRISn7FUk&t=674s).

[11:35](https://www.youtube.com/watch?v=3ELRISn7FUk&t=695s) · Only a few soft sounds are used: a pop when something appears, a whoosh when a scene changes, and a click when something lands. The music “sits quietly behind the voice”.

<img src="img/sounds.webp" width="600" alt="Three cards: pop when something appears, whoosh when a scene changes, click when something lands">

*[11:37](https://www.youtube.com/watch?v=3ELRISn7FUk&t=697s) Three sounds are enough.*

[11:47](https://www.youtube.com/watch?v=3ELRISn7FUk&t=707s) · For the music you have two choices. With an Epidemic Sound plan, Claude finds a calm track and downloads it. Or you give Claude any music file you like, and it mixes that in for you.

<img src="img/frames/089.webp" width="420" alt="Two cards: Claude finds a track, or you give it your own song">

*The paid way on the left, the free way on the right.*

**Step 7: Music** ([11:47](https://www.youtube.com/watch?v=3ELRISn7FUk&t=707s))

```text
Find a calm track without vocals on Epidemic Sound. (Or: use the song I attached.)
```

**Step 7: Sounds and export** ([12:02](https://www.youtube.com/watch?v=3ELRISn7FUk&t=722s))

```text
Add a soft sound for every object that lands or appears, on the exact frame. Keep the music well under the voice. Then make the final video, vertical, sixty frames per second.
```

[12:02](https://www.youtube.com/watch?v=3ELRISn7FUk&t=722s) · All of this can go in one message, including the request for the final video. The message typed on screen is shorter than the one above: it leaves out the line about keeping the music under the voice.

[12:08](https://www.youtube.com/watch?v=3ELRISn7FUk&t=728s) · Then you wait. These 19 seconds took 7 minutes on the narrator’s computer, “because it draws 60 pictures for every second”. That makes about 1,140 pictures.

<img src="img/frames/091.webp" width="420" alt="Scene one beside the words 7 minutes">

*The time it took on the narrator’s computer.*

### Two last checks

[12:18](https://www.youtube.com/watch?v=3ELRISn7FUk&t=738s) · First, ask Claude. It goes through the finished file and looks for frozen pictures, sudden jumps and “words that come too early”.

**Step 7: The last check** ([12:18](https://www.youtube.com/watch?v=3ELRISn7FUk&t=738s))

```text
Check the finished file for freezes, jumps, overlaps and late words. List every problem with its time, and fix them.
```

[12:27](https://www.youtube.com/watch?v=3ELRISn7FUk&t=747s) · On screen the message is shorter: “Check the finished file for freezes, jumps and late words, and fix what you find.”

[12:29](https://www.youtube.com/watch?v=3ELRISn7FUk&t=749s) · Then watch it yourself, once with sound and once without. Claude can measure the sound, “but your ears still have to make the final decision”.

[12:39](https://www.youtube.com/watch?v=3ELRISn7FUk&t=759s) · **The finished reel** plays from [12:39](https://www.youtube.com/watch?v=3ELRISn7FUk&t=759s) to 13:01. The five scenes at the top of this page are taken from it.

### Taking it further: Watch it once for your ears and once for your eyes

With sound on, listen for a landing that comes just before or just after its word, and for music that makes you strain to hear the voice.

With sound off, check that the big words alone still tell the story, because plenty of people scroll with their phone on mute. The five huge words here are multitasking, switching, focus, one and finish. That is nearly the whole script.

**A check with the sound off** (from these notes)

```text
Show me one still from the middle of each scene, in order, with no sound and no explanation. For each one, tell me what a person who cannot hear the voice would think it says.
```

## Keep the seven steps and change the world

[Watch 13:01 to 13:48](https://www.youtube.com/watch?v=3ELRISn7FUk&t=781s)

[13:05](https://www.youtube.com/watch?v=3ELRISn7FUk&t=785s) · All four reels from the opening use the same seven steps. Only the world they live in is different. To choose yours, **“pick two colors and one family of objects and stay with them”**.

| Reel | Colours and objects | |
|---|---|---|
| **The briefing reel** | Black and red. A chess king, a leather bag and a trophy. [13:17](https://www.youtube.com/watch?v=3ELRISn7FUk&t=797s) | <img src="img/world-context.webp" width="240" alt="The briefing reel"> |
| **The usage reel** | Banknote green, torn paper and gold coins. [13:23](https://www.youtube.com/watch?v=3ELRISn7FUk&t=803s) | <img src="img/world-usage.webp" width="240" alt="The usage reel"> |
| **The last one** | A white studio, cobalt blue and one rough stone head. [13:28](https://www.youtube.com/watch?v=3ELRISn7FUk&t=808s) | <img src="img/world-better.webp" width="240" alt="The last one"> |
| **If you sell coffee** | Warm brown. Beans and cups. [13:39](https://www.youtube.com/watch?v=3ELRISn7FUk&t=819s) | <img src="img/world-coffee.webp" width="240" alt="If you sell coffee"> |
| **If you teach history** | Maps, coins and old paper. [13:44](https://www.youtube.com/watch?v=3ELRISn7FUk&t=824s) | <img src="img/world-history.webp" width="240" alt="If you teach history"> |

### Taking it further: If your objects could share a room, they can share a reel

Below are four more worlds to start from. They are suggestions from these notes, built the same way. Settle yours before step 1, and you won’t meet the red apple problem later.

| If you… | Two colours | One family of objects |
|---|---|---|
| do people’s accounts | Ledger green and cream | Receipts, a rubber stamp, a brass paperclip, an old adding machine |
| run a gym | Chalk white and black | An iron plate, a rope, a stopwatch, a block of chalk |
| bake | Crust brown and flour white | A rolling pin, a loaf, a whisk, an egg |
| build software | Terminal green and black | A keyboard key, a tangled cable, a rubber duck, a floppy disk |

**Your own world, before step 1** (from these notes)

```text
For everything we make today, use only [color], [color] and black or cream. Every object must belong to one family: [things you would find in a bakery]. Never use [icons, gradients, stock office people]. If an idea needs something outside this, tell me before you use it.
```

## Or type one sentence and answer two questions

[Watch 13:48 to 15:20](https://www.youtube.com/watch?v=3ELRISn7FUk&t=828s)

[13:52](https://www.youtube.com/watch?v=3ELRISn7FUk&t=832s) · The video shows the steps one at a time so that you understand why they work. “But you don’t have to do these steps one by one.” With the skill installed, open a new chat and write one sentence.

**The short way, with the skill installed** ([14:07](https://www.youtube.com/watch?v=3ELRISn7FUk&t=847s))

```text
Make me a reel about [topic].
```

1. **You:** Type one sentence (“Make me a reel about fresh coffee.”)
2. **Claude:** Writes five lines and plans a scene for each
3. **You:** Stop 1: do you like the plan? (Your first yes, or your changes)
4. **Claude:** Finds the photos, cuts them out, checks every edge and picks the music
5. **You:** Record your voice (One recording with all the lines)
6. **Claude:** Shows a still picture of every scene
7. **You:** Stop 2: what would you change? (Your second yes, or your changes)
8. **Claude:** Draws the whole video, adds the sounds and checks the file

[14:12](https://www.youtube.com/watch?v=3ELRISn7FUk&t=852s) · For the coffee reel, Claude wrote five lines, planned a scene for each, and stopped to ask for an opinion. After a yes it found the photos, cut them out, checked every edge and picked the music. “The only thing it needs from you is the recording of your voice.”

<img src="img/frames/111.webp" width="600" alt="Claude’s plan for the coffee reel: five lines, each with an object">

*[14:15](https://www.youtube.com/watch?v=3ELRISn7FUk&t=855s) Stop one: the plan, with an object for every line.*

<img src="img/frames/114.webp" width="600" alt="Coffee objects cut out on bright green">

*[14:26](https://www.youtube.com/watch?v=3ELRISn7FUk&t=866s) Between the stops: the bright-background check from step 4.*

[14:35](https://www.youtube.com/watch?v=3ELRISn7FUk&t=875s) · At the second stop Claude shows stills of every scene, and you say what you would change. Here the grinder was covering the words, so the request was for more room.

<img src="img/grinder.webp" width="600" alt="The grinder scene before and after the message Give the words more room">

*[14:42](https://www.youtube.com/watch?v=3ELRISn7FUk&t=882s) Stop two: one short correction.*

**With the skill: a correction at stop two** ([14:42](https://www.youtube.com/watch?v=3ELRISn7FUk&t=882s))

```text
Give the words more room.
```

[14:48](https://www.youtube.com/watch?v=3ELRISn7FUk&t=888s) · After the second yes, it draws the whole video, adds the sounds and checks the finished file. This is what came out:

| Your morning coffee is probably stale. | The flavor starts leaving the moment you grind it. | So buy whole beans, | and grind only what you need. | Same cup, completely different morning. |
|---|---|---|---|---|
| <img src="img/coffee-1.webp" width="150" alt="Scene 1"> | <img src="img/coffee-2.webp" width="150" alt="Scene 2"> | <img src="img/coffee-3.webp" width="150" alt="Scene 3"> | <img src="img/coffee-4.webp" width="150" alt="Scene 4"> | <img src="img/coffee-5.webp" width="150" alt="Scene 5"> |

*[14:57](https://www.youtube.com/watch?v=3ELRISn7FUk&t=897s) The coffee reel, made from one sentence.*

[15:12](https://www.youtube.com/watch?v=3ELRISn7FUk&t=912s) · That was one sentence, one recording and two answers. Don’t skip the answers, “because that’s where your own taste comes in”.

<img src="img/frames/125.webp" width="420" alt="Three cards: one sentence, one recording, two answers">

*Everything you put in yourself.*

### Taking it further: Spend your attention where changes are still cheap

|  | Step by step | With the skill |
|---|---|---|
| Your messages | About a dozen, plus corrections | One sentence, one recording, two answers |
| You can step in | After every step | At the plan and at the stills |
| Good for | Your first reel, or one that has to be exactly right | The next ones, once you know what you like |

The two stops sit exactly where changes are cheap: the plan is still text, and the stills take seconds. Check the plan with the photo question from [step 2](#give-every-line-one-thing-you-could-photograph), and check the stills with the three questions from [step 6](#build-one-scene-fix-it-then-ask-for-the-rest).

## The brief does it, and so do the small corrections

[Watch 15:20 to 16:03](https://www.youtube.com/watch?v=3ELRISn7FUk&t=920s)

[15:25](https://www.youtube.com/watch?v=3ELRISn7FUk&t=925s) · If you remember one thing, remember that the tool isn’t what makes a video look expensive. “The brief does it, and so do the small corrections that you’re willing to make.”

<img src="img/frames/126.webp" width="420" alt="The brief, and the small corrections, between the plain statue scene and the typewriter scene">

*The statue reel’s two versions, on either side of the reason.*

[15:36](https://www.youtube.com/watch?v=3ELRISn7FUk&t=936s) · So start with five short lines, give each one its own scene, “and keep fixing what you see until nothing bothers you anymore”.

### The main points

- Claude doesn’t generate a clip. It writes a program that draws about 60 pictures a second, so you can change one thing and leave the rest alone.
- Five things separate cheap from expensive: a new scene for every line, one main colour, real photographs, depth, and exact timing.
- Words come first. Five short lines that name a problem, show why, and say what to do are half the reel.
- For every line, ask what you could photograph that means this. Tell Claude what you don’t want as well.
- Change things while they are cheap: first as text, then as stills, and only then as video.
- Record the voice before anything moves. The list of word times decides when everything happens.
- Good feedback says what you see, says where you see it, and tells Claude to keep everything else the same.
- Two colours and one family of objects are enough to make the style your own.

## What went wrong, and the fix

| When | What you see | Why it happens | What fixed it |
|---|---|---|---|
| [1:42](https://www.youtube.com/watch?v=3ELRISn7FUk&t=102s) | The whole reel uses one statue on one background | Nothing new to look at | Give every line its own scene |
| [4:56](https://www.youtube.com/watch?v=3ELRISn7FUk&t=296s) | You run out of breath reading a line | The line is too long | Read every version out loud and shorten it |
| [6:12](https://www.youtube.com/watch?v=3ELRISn7FUk&t=372s) | You get icons and blue gradients | Claude wasn’t told what to avoid | “No icons, no stock office people.” |
| [6:27](https://www.youtube.com/watch?v=3ELRISn7FUk&t=387s) | The plan has a red apple in a yellow, black and cream reel | The object breaks the colours | Ask it to stay with the three colours. It chose an orange. |
| [7:38](https://www.youtube.com/watch?v=3ELRISn7FUk&t=458s) | The gold trophy turns out to be the World Cup | A well-known design | Use a plain trophy |
| [8:12](https://www.youtube.com/watch?v=3ELRISn7FUk&t=492s) | Only the seal of the envelope is left | The paper looked like background | “Keep the whole envelope, not only the seal.” |
| [9:58](https://www.youtube.com/watch?v=3ELRISn7FUk&t=598s) | The big word touches both edges and the statue feels far away | Too little room, too small a statue | Say what you see and where, and keep the rest the same |
| [10:55](https://www.youtube.com/watch?v=3ELRISn7FUk&t=655s) | The word focus is sharp before the glass arrives | Nothing left to discover | “Keep the word focus blurry until the voice says it.” |
| [14:42](https://www.youtube.com/watch?v=3ELRISn7FUk&t=882s) | The grinder covers the words | The object is in the way of the text | “Give the words more room.” |

## All the prompts

**The short way, with the skill installed** ([14:07](https://www.youtube.com/watch?v=3ELRISn7FUk&t=847s))

```text
Make me a reel about [topic].
```

**Step 1: Words** ([4:38](https://www.youtube.com/watch?v=3ELRISn7FUk&t=278s))

```text
Write a 20 second reel about [topic]. Five spoken lines, under twelve words each. Line one should make people recognize themselves. The last line should tell them what to do. Give me three versions.
```

**Step 2: Scenes** ([5:56](https://www.youtube.com/watch?v=3ELRISn7FUk&t=356s))

```text
Plan one scene for each line. For every scene give me the real object that stands for the idea, what moves, one main color, and the single word that should be huge. No icons, no stock office people. Use only [color], [color] and [color].
```

**Step 3: Photos** ([7:03](https://www.youtube.com/watch?v=3ELRISn7FUk&t=423s))

```text
Find a photo for every object in the plan on Unsplash. The whole object should be in the picture, on a plain background, with light from one side. Show me the best ones on one sheet with numbers.
```

**Step 4: Cut out** ([8:02](https://www.youtube.com/watch?v=3ELRISn7FUk&t=482s))

```text
Cut out every photo. Show me all of them on one bright background so I can check the edges.
```

**Step 4: Fix a bad cut-out** ([8:28](https://www.youtube.com/watch?v=3ELRISn7FUk&t=508s))

```text
Keep the whole envelope, not only the seal.
```

**Step 5: Voice** ([9:11](https://www.youtube.com/watch?v=3ELRISn7FUk&t=551s))

```text
Here is one recording with all the lines. Cut it into lines, find the exact time of every word, and show me the list.
```

**Step 6: Build one scene** ([9:46](https://www.youtube.com/watch?v=3ELRISn7FUk&t=586s))

```text
Build scene one only. Follow the plan and the word times. Then show me six still frames from it, side by side.
```

**Step 6: Feedback that works** ([10:15](https://www.youtube.com/watch?v=3ELRISn7FUk&t=615s))

```text
In frame [three] the [clock] covers [the letter t]. Move it to [the left of the face]. Keep everything else the same.
```

**Step 6: Build the other scenes** ([10:36](https://www.youtube.com/watch?v=3ELRISn7FUk&t=636s))

```text
Scene one is the standard. Build the other four at that level, each with its own objects and movement. Then check every frame for overlaps before you show me.
```

**Step 6: Fix a moment that gives itself away** ([11:04](https://www.youtube.com/watch?v=3ELRISn7FUk&t=664s))

```text
Keep the word focus blurry until the voice says it.
```

**Step 7: Music** ([11:47](https://www.youtube.com/watch?v=3ELRISn7FUk&t=707s))

```text
Find a calm track without vocals on Epidemic Sound. (Or: use the song I attached.)
```

**Step 7: Sounds and export** ([12:02](https://www.youtube.com/watch?v=3ELRISn7FUk&t=722s))

```text
Add a soft sound for every object that lands or appears, on the exact frame. Keep the music well under the voice. Then make the final video, vertical, sixty frames per second.
```

**Step 7: The last check** ([12:18](https://www.youtube.com/watch?v=3ELRISn7FUk&t=738s))

```text
Check the finished file for freezes, jumps, overlaps and late words. List every problem with its time, and fix them.
```

**With the skill: a correction at stop two** ([14:42](https://www.youtube.com/watch?v=3ELRISn7FUk&t=882s))

```text
Give the words more room.
```

**When no object comes to mind** (from these notes)

```text
For line [three], give me five real objects that could stand for it, and say what each one could do on screen. Nothing you would find in an icon set.
```

**When a cut-out looks wrong** (from these notes)

```text
In cut-out [number], [the handle] is missing. Go back to the original photo and keep [the whole cup, including the handle]. Show it again on the bright background. Leave the other cut-outs as they are.
```

**Your own world, before step 1** (from these notes)

```text
For everything we make today, use only [color], [color] and black or cream. Every object must belong to one family: [things you would find in a bakery]. Never use [icons, gradients, stock office people]. If an idea needs something outside this, tell me before you use it.
```

**A check with the sound off** (from these notes)

```text
Show me one still from the middle of each scene, in order, with no sound and no explanation. For each one, tell me what a person who cannot hear the voice would think it says.
```

## Checklist

**Set up, once**

- [ ] Add the skill under Plugins, after reading what’s in it
- [ ] Connect Unsplash, and Epidemic Sound if you have a plan
- [ ] Allow internet access and the two websites under Settings, Capabilities
- [ ] Choose two colours and one family of objects

**Words**

- [ ] Ask for three versions of five lines
- [ ] Read all of them out loud
- [ ] Mix the best parts
- [ ] Check the order: problem, why, what to do

**Scenes**

- [ ] Every line has an object you could photograph
- [ ] Every scene has something that moves, one main colour and one huge word
- [ ] The prompt says what you don’t want
- [ ] All changes are made while the plan is still text

**Photos and cut-outs**

- [ ] Whole object, plain background, light from one side
- [ ] No logos, famous products or well-known trophies
- [ ] Every cut-out checked on one bright background
- [ ] Nothing missing, and no holes left filled in

**Voice**

- [ ] All lines recorded in one go in a quiet room
- [ ] You have seen the list of words and times

**Build**

- [ ] Scene one built first, as six still frames
- [ ] Each correction says what, where, and keep the rest
- [ ] The other scenes use scene one as the standard
- [ ] Nothing covers the words, nothing is cut off, something always happens

**Sound and export**

- [ ] A soft sound on every landing, and music well under the voice
- [ ] Claude has checked for freezes, jumps, overlaps and late words
- [ ] You have watched it once with sound
- [ ] You have watched it once without sound

## Glossary

| Term | Meaning |
|---|---|
| **Allowed websites** | The addresses Claude may reach while it makes files. This workflow needs one for photos and one for music. |
| **Brief** | The description of what you want: the lines, the scenes, the colours and what to avoid. |
| **Bright background check** | Showing every cut-out on a strong flat colour, because bad edges are easy to see there. |
| **Capabilities** | The part of Claude’s settings where you switch on internet access for making files. |
| **Claude Code** | Another way to use Claude, used in the video because its text is bigger. The steps are the same in the normal app. |
| **Cut-out** | A photo with its background removed, so only the object is left. |
| **Depth map** | A black and white copy of a photo that stores distance. White is near and black is far. |
| **Draw (render)** | Turning the program into the finished video, picture by picture. 19 seconds took 7 minutes in the video. |
| **Epidemic Sound** | A paid music library. Claude can search it and download a track once it is connected. |
| **Export** | Making the final video file. Here it is vertical, at 60 pictures per second. |
| **Family of objects** | Things that belong together, such as beans and cups, or maps and coins. A reel keeps to one family. |
| **Frame** | One single picture in a video. |
| **Freeze** | A stretch where the picture stops moving by mistake. |
| **Huge word** | The one word in each scene that is set much larger than the rest. |
| **Jump** | A sudden change of position between two pictures that should flow. |
| **Landing** | The moment an object arrives. It should fall on the word it belongs to, with a soft click. |
| **Late or early word** | A word that appears after or before you hear it. |
| **Main colour** | The single colour that leads a scene, next to black or cream. |
| **Motion designer** | Someone who designs moving graphics. The video says to treat Claude as one who sits next to you. |
| **Opus 5.6** | The Claude model the video uses for all of its reels. |
| **Overlap** | One thing covering another. Good when planned for depth, bad when it hides the words. |
| **Pass** | One round of work on the same photo. The first cuts it out and the second finds the depth. |
| **Plugin** | An add-on you upload to Claude. The skill is added through the Plugins page. |
| **Pop, whoosh, click** | The three sounds used: something appears, a scene changes, something lands. |
| **Reel** | A short vertical video for a phone. The ones here are around 20 seconds. |
| **Scene** | One place with one main object and colour. Every line of the script gets its own. |
| **Skill** | A set of instructions that Claude reads before it starts working. |
| **Still** | A single picture taken from a scene, used to check it before making the video. |
| **Stop** | A point where the skill waits for your answer. There are two: the plan and the stills. |
| **Unsplash** | A free photo library. Its photos can be used in commercial videos. |
| **Video generator** | A tool that turns a sentence into a finished clip. Claude is not one. |
| **Word times** | The list of when each word is spoken. Everything that moves is timed from it. |

## Transcript

<details><summary><b>How it works</b> (0:00 to 1:35)</summary>

- [0:00](https://www.youtube.com/watch?v=3ELRISn7FUk&t=0s) Every video you are looking at was made with Claude Opus 5.6.
- [0:05](https://www.youtube.com/watch?v=3ELRISn7FUk&t=5s) There was no camera, no editing software, and no designer.
- [0:09](https://www.youtube.com/watch?v=3ELRISn7FUk&t=9s) In this video, I’m going to show you exactly how they were made, and we will build a brand new one together from an empty folder to a finished reel.
- [0:18](https://www.youtube.com/watch?v=3ELRISn7FUk&t=18s) You won’t write any code because Claude does that part.
- [0:22](https://www.youtube.com/watch?v=3ELRISn7FUk&t=22s) You only need to know what to ask for.
- [0:24](https://www.youtube.com/watch?v=3ELRISn7FUk&t=24s) And that is what makes the difference between a video that looks cheap and one that looks expensive.
- [0:30](https://www.youtube.com/watch?v=3ELRISn7FUk&t=30s) I have also packed the whole workflow into one free skill that you can download and I’ll show you how to use it in a few minutes.
- [0:41](https://www.youtube.com/watch?v=3ELRISn7FUk&t=41s) Let’s clear up one thing first because it changes how you ask.
- [0:45](https://www.youtube.com/watch?v=3ELRISn7FUk&t=45s) Claude Opus 5.6 is not a video generator.
- [0:50](https://www.youtube.com/watch?v=3ELRISn7FUk&t=50s) You don’t type a sentence and wait for a clip to come out.
- [0:54](https://www.youtube.com/watch?v=3ELRISn7FUk&t=54s) Instead, it writes a small program that draws your video, one picture at a time.
- [1:00](https://www.youtube.com/watch?v=3ELRISn7FUk&t=60s) A 30-second reel is about 1,800 pictures, and the program knows exactly what belongs in every single one.
- [1:09](https://www.youtube.com/watch?v=3ELRISn7FUk&t=69s) That sounds like more work, but it gives you something a video generator can’t.
- [1:14](https://www.youtube.com/watch?v=3ELRISn7FUk&t=74s) You can say ‘make the king land a little earlier’ and only that changes.
- [1:19](https://www.youtube.com/watch?v=3ELRISn7FUk&t=79s) Everything else stays exactly as it was.
- [1:22](https://www.youtube.com/watch?v=3ELRISn7FUk&t=82s) So think of Claude as a motion designer who sits next to you.
- [1:26](https://www.youtube.com/watch?v=3ELRISn7FUk&t=86s) It’s fast and it’s patient, but it still needs a good brief and honest feedback.

</details>

<details><summary><b>Five rules</b> (1:35 to 3:09)</summary>

- [1:35](https://www.youtube.com/watch?v=3ELRISn7FUk&t=95s) Before we build anything, I want you to see a mistake I made because it will save you a lot of time.
- [1:42](https://www.youtube.com/watch?v=3ELRISn7FUk&t=102s) This was my first version of the statue reel.
- [1:45](https://www.youtube.com/watch?v=3ELRISn7FUk&t=105s) It looks nice and the statue is beautiful, but watch it for 10 seconds.
- [1:50](https://www.youtube.com/watch?v=3ELRISn7FUk&t=110s) It’s the same statue on the same background the whole way through.
- [1:56](https://www.youtube.com/watch?v=3ELRISn7FUk&t=116s) Now, here is the second version.
- [1:58](https://www.youtube.com/watch?v=3ELRISn7FUk&t=118s) The voice is the same and so are the words.
- [2:01](https://www.youtube.com/watch?v=3ELRISn7FUk&t=121s) But every few seconds, you are somewhere new with something new to look at.
- [2:06](https://www.youtube.com/watch?v=3ELRISn7FUk&t=126s) When I put them side by side, I could see five things that made the difference.
- [2:11](https://www.youtube.com/watch?v=3ELRISn7FUk&t=131s) And every reel I’ve made since follows them.
- [2:15](https://www.youtube.com/watch?v=3ELRISn7FUk&t=135s) The first one is that every line gets its own scene.
- [2:18](https://www.youtube.com/watch?v=3ELRISn7FUk&t=138s) So, the picture changes when the idea changes.
- [2:22](https://www.youtube.com/watch?v=3ELRISn7FUk&t=142s) The second is that each scene has only one main color plus black or cream.
- [2:28](https://www.youtube.com/watch?v=3ELRISn7FUk&t=148s) That is what makes it feel designed instead of decorated.
- [2:33](https://www.youtube.com/watch?v=3ELRISn7FUk&t=153s) The third is that the objects are real photographs cut out from their backgrounds.
- [2:38](https://www.youtube.com/watch?v=3ELRISn7FUk&t=158s) A real chess king has scratches and shadows that a drawing doesn’t have.
- [2:45](https://www.youtube.com/watch?v=3ELRISn7FUk&t=165s) The fourth is depth.
- [2:47](https://www.youtube.com/watch?v=3ELRISn7FUk&t=167s) Some things sit in front of the words and some sit behind them and the light moves across them slowly.
- [2:54](https://www.youtube.com/watch?v=3ELRISn7FUk&t=174s) And the fifth is timing.
- [2:56](https://www.youtube.com/watch?v=3ELRISn7FUk&t=176s) Each word appears at the moment you hear it and each object lands on the word it belongs to.
- [3:03](https://www.youtube.com/watch?v=3ELRISn7FUk&t=183s) Keep these five in mind because we’re going to do each of them one after the other.

</details>

<details><summary><b>Set up</b> (3:09 to 4:17)</summary>

- [3:12](https://www.youtube.com/watch?v=3ELRISn7FUk&t=192s) Let’s set everything up first.
- [3:14](https://www.youtube.com/watch?v=3ELRISn7FUk&t=194s) You don’t need any special software for this.
- [3:16](https://www.youtube.com/watch?v=3ELRISn7FUk&t=196s) The normal Claude app is enough in your browser or on your computer.
- [3:21](https://www.youtube.com/watch?v=3ELRISn7FUk&t=201s) First, download the free skill from the link in the description.
- [3:25](https://www.youtube.com/watch?v=3ELRISn7FUk&t=205s) A skill is simply a set of instructions that Claude reads before it starts working.
- [3:30](https://www.youtube.com/watch?v=3ELRISn7FUk&t=210s) And this one contains everything I learned while making these reels.
- [3:34](https://www.youtube.com/watch?v=3ELRISn7FUk&t=214s) In Claude, open plugins in the sidebar.
- [3:37](https://www.youtube.com/watch?v=3ELRISn7FUk&t=217s) Click add.
- [3:38](https://www.youtube.com/watch?v=3ELRISn7FUk&t=218s) Choose upload plugin and pick the file you just downloaded.
- [3:41](https://www.youtube.com/watch?v=3ELRISn7FUk&t=221s) That’s the whole installation.
- [3:44](https://www.youtube.com/watch?v=3ELRISn7FUk&t=224s) Next, we connect two services so Claude can do the searching for us.
- [3:48](https://www.youtube.com/watch?v=3ELRISn7FUk&t=228s) Unsplash has free photos and Epidemic Sound has the music.
- [3:53](https://www.youtube.com/watch?v=3ELRISn7FUk&t=233s) You connect each of them once and after that, Claude uses them by itself.
- [3:58](https://www.youtube.com/watch?v=3ELRISn7FUk&t=238s) There’s one setting left.
- [3:59](https://www.youtube.com/watch?v=3ELRISn7FUk&t=239s) Allow Claude to use the internet while it makes files because that’s how the photos and the music get into your video.
- [4:07](https://www.youtube.com/watch?v=3ELRISn7FUk&t=247s) Then pick Opus 5.6 and you are ready.
- [4:10](https://www.youtube.com/watch?v=3ELRISn7FUk&t=250s) I recorded my messages in Claude Code because the text is bigger there, but everything works the same way in the normal app.

</details>

<details><summary><b>Words</b> (4:17 to 5:29)</summary>

- [4:20](https://www.youtube.com/watch?v=3ELRISn7FUk&t=260s) Now we can start and we start with words, not pictures.
- [4:24](https://www.youtube.com/watch?v=3ELRISn7FUk&t=264s) A good reel is one idea told in about five short lines.
- [4:29](https://www.youtube.com/watch?v=3ELRISn7FUk&t=269s) Our idea is that doing one thing at a time beats doing everything at once.
- [4:34](https://www.youtube.com/watch?v=3ELRISn7FUk&t=274s) Everybody has felt that.
- [4:35](https://www.youtube.com/watch?v=3ELRISn7FUk&t=275s) So, nobody needs it explained.
- [4:38](https://www.youtube.com/watch?v=3ELRISn7FUk&t=278s) This is the prompt I use.
- [4:39](https://www.youtube.com/watch?v=3ELRISn7FUk&t=279s) I ask for five spoken lines under 12 words each.
- [4:44](https://www.youtube.com/watch?v=3ELRISn7FUk&t=284s) The first line should make people recognize themselves and the last one should tell them what to do.
- [4:49](https://www.youtube.com/watch?v=3ELRISn7FUk&t=289s) And I always ask for three versions.
- [4:52](https://www.youtube.com/watch?v=3ELRISn7FUk&t=292s) Claude gives me three versions and I read all of them out loud.
- [4:56](https://www.youtube.com/watch?v=3ELRISn7FUk&t=296s) That’s the real test.
- [4:58](https://www.youtube.com/watch?v=3ELRISn7FUk&t=298s) If I run out of breath, the line is too long.
- [5:01](https://www.youtube.com/watch?v=3ELRISn7FUk&t=301s) I mixed my favorite parts and this is what I’m going with.
- [5:05](https://www.youtube.com/watch?v=3ELRISn7FUk&t=305s) You are not multitasking.
- [5:07](https://www.youtube.com/watch?v=3ELRISn7FUk&t=307s) You are just switching, again and again.
- [5:10](https://www.youtube.com/watch?v=3ELRISn7FUk&t=310s) And every switch costs you your focus.
- [5:13](https://www.youtube.com/watch?v=3ELRISn7FUk&t=313s) So pick one thing and put the rest away.
- [5:15](https://www.youtube.com/watch?v=3ELRISn7FUk&t=315s) Finish it, then start the next one.
- [5:18](https://www.youtube.com/watch?v=3ELRISn7FUk&t=318s) Look at how it moves.
- [5:20](https://www.youtube.com/watch?v=3ELRISn7FUk&t=320s) It names the problem.
- [5:21](https://www.youtube.com/watch?v=3ELRISn7FUk&t=321s) It shows you why.
- [5:23](https://www.youtube.com/watch?v=3ELRISn7FUk&t=323s) And then it gives you something to do.
- [5:25](https://www.youtube.com/watch?v=3ELRISn7FUk&t=325s) When your lines do that, half the reel is already finished.

</details>

<details><summary><b>Scenes</b> (5:29 to 6:46)</summary>

- [5:32](https://www.youtube.com/watch?v=3ELRISn7FUk&t=332s) We have five lines.
- [5:34](https://www.youtube.com/watch?v=3ELRISn7FUk&t=334s) So, we need five scenes.
- [5:36](https://www.youtube.com/watch?v=3ELRISn7FUk&t=336s) For each one, I ask a simple question.
- [5:38](https://www.youtube.com/watch?v=3ELRISn7FUk&t=338s) What could I photograph that means this?
- [5:41](https://www.youtube.com/watch?v=3ELRISn7FUk&t=341s) Take our first line.
- [5:43](https://www.youtube.com/watch?v=3ELRISn7FUk&t=343s) You are not multitasking.
- [5:45](https://www.youtube.com/watch?v=3ELRISn7FUk&t=345s) You could write the word ‘multitasking’ on the screen, but that’s boring.
- [5:49](https://www.youtube.com/watch?v=3ELRISn7FUk&t=349s) A statue with a phone, a clock, and a coffee cup flying around its head says it in 1 second.
- [5:56](https://www.youtube.com/watch?v=3ELRISn7FUk&t=356s) This is the prompt that gets you a plan like that.
- [5:59](https://www.youtube.com/watch?v=3ELRISn7FUk&t=359s) For every line, I ask for the real object, what moves, one main color, and the single word that should be huge.
- [6:08](https://www.youtube.com/watch?v=3ELRISn7FUk&t=368s) Notice the last part.
- [6:10](https://www.youtube.com/watch?v=3ELRISn7FUk&t=370s) I told Claude what I don’t want.
- [6:12](https://www.youtube.com/watch?v=3ELRISn7FUk&t=372s) If you leave that out, you’ll often get icons and blue gradients, and that’s the look we’re trying to get away from.
- [6:19](https://www.youtube.com/watch?v=3ELRISn7FUk&t=379s) Here’s the plan.
- [6:20](https://www.youtube.com/watch?v=3ELRISn7FUk&t=380s) A light switch that snaps on and off, a magnifying glass for focus, and an orange is the one thing we pick.
- [6:27](https://www.youtube.com/watch?v=3ELRISn7FUk&t=387s) At first, Claude suggested a red apple.
- [6:30](https://www.youtube.com/watch?v=3ELRISn7FUk&t=390s) I asked it to stay with yellow, black, and cream, so it swapped the apple for an orange.
- [6:36](https://www.youtube.com/watch?v=3ELRISn7FUk&t=396s) Always make your changes now while it’s only text.
- [6:40](https://www.youtube.com/watch?v=3ELRISn7FUk&t=400s) Changing a sentence takes seconds, and changing a finished scene takes much longer.

</details>

<details><summary><b>Photos</b> (6:46 to 7:49)</summary>

- [6:49](https://www.youtube.com/watch?v=3ELRISn7FUk&t=409s) The plan tells us which objects we need.
- [6:52](https://www.youtube.com/watch?v=3ELRISn7FUk&t=412s) Now, you could search for every photo yourself, but we don’t have to because Claude is connected to Unsplash.
- [6:58](https://www.youtube.com/watch?v=3ELRISn7FUk&t=418s) The photos there are free and you can use them in commercial videos.
- [7:03](https://www.youtube.com/watch?v=3ELRISn7FUk&t=423s) So, Claude searches for every object and puts the best photos on one sheet.
- [7:08](https://www.youtube.com/watch?v=3ELRISn7FUk&t=428s) I only look at the sheet and tell it which ones I like.
- [7:12](https://www.youtube.com/watch?v=3ELRISn7FUk&t=432s) Not every photo works, though.
- [7:15](https://www.youtube.com/watch?v=3ELRISn7FUk&t=435s) Look for three things.
- [7:16](https://www.youtube.com/watch?v=3ELRISn7FUk&t=436s) The whole object should be in the picture with nothing cut off.
- [7:20](https://www.youtube.com/watch?v=3ELRISn7FUk&t=440s) The background should be plain and the light should come from one side because that light is what makes it look solid later.
- [7:28](https://www.youtube.com/watch?v=3ELRISn7FUk&t=448s) Then Claude downloads the ones we picked in full quality.
- [7:32](https://www.youtube.com/watch?v=3ELRISn7FUk&t=452s) I didn’t open a single website and I didn’t save or crop anything.
- [7:38](https://www.youtube.com/watch?v=3ELRISn7FUk&t=458s) One small warning, be careful with logos, famous products, and well-known trophies.
- [7:44](https://www.youtube.com/watch?v=3ELRISn7FUk&t=464s) I nearly used a gold trophy that turned out to be the World Cup, so I chose a plain one instead.

</details>

<details><summary><b>Cut out</b> (7:49 to 8:53)</summary>

- [7:53](https://www.youtube.com/watch?v=3ELRISn7FUk&t=473s) Right now, these are flat photos, and we want them to feel like real objects that we can move around.
- [7:58](https://www.youtube.com/watch?v=3ELRISn7FUk&t=478s) Claude does that by itself in two passes.
- [8:02](https://www.youtube.com/watch?v=3ELRISn7FUk&t=482s) In the first pass, it finds the object and removes the background.
- [8:06](https://www.youtube.com/watch?v=3ELRISn7FUk&t=486s) Then, it shows me every cutout on a bright color because that’s where bad edges show up.
- [8:12](https://www.youtube.com/watch?v=3ELRISn7FUk&t=492s) Here’s one from an earlier reel that went wrong.
- [8:15](https://www.youtube.com/watch?v=3ELRISn7FUk&t=495s) Do you see the envelope?
- [8:17](https://www.youtube.com/watch?v=3ELRISn7FUk&t=497s) Only the red seal is left because the seal looked like the object and the paper looked like the background.
- [8:25](https://www.youtube.com/watch?v=3ELRISn7FUk&t=505s) When that happens, you simply tell Claude what’s missing.
- [8:28](https://www.youtube.com/watch?v=3ELRISn7FUk&t=508s) Keep the whole envelope, not only the seal.
- [8:31](https://www.youtube.com/watch?v=3ELRISn7FUk&t=511s) And now it’s right.
- [8:33](https://www.youtube.com/watch?v=3ELRISn7FUk&t=513s) The second pass is my favorite one.
- [8:35](https://www.youtube.com/watch?v=3ELRISn7FUk&t=515s) Claude works out which parts of the photo are close to you and which are far away, and it saves that as a black and white picture.
- [8:42](https://www.youtube.com/watch?v=3ELRISn7FUk&t=522s) White is near and black is far.
- [8:46](https://www.youtube.com/watch?v=3ELRISn7FUk&t=526s) With that picture, the light can travel across the face and the statue can turn a little even though it’s still just one photo.

</details>

<details><summary><b>Voice</b> (8:53 to 9:34)</summary>

- [8:57](https://www.youtube.com/watch?v=3ELRISn7FUk&t=537s) Before we animate anything, we need the voice because the voice decides when everything happens.
- [9:04](https://www.youtube.com/watch?v=3ELRISn7FUk&t=544s) You can read all the lines into your phone in one go in a quiet room and give Claude that one recording.
- [9:11](https://www.youtube.com/watch?v=3ELRISn7FUk&t=551s) It cuts the recording into lines by itself.
- [9:14](https://www.youtube.com/watch?v=3ELRISn7FUk&t=554s) If you don’t like your own voice, any voice tool works, too.
- [9:19](https://www.youtube.com/watch?v=3ELRISn7FUk&t=559s) Then Claude listens to it and writes down the moment each word is spoken.
- [9:24](https://www.youtube.com/watch?v=3ELRISn7FUk&t=564s) It’s just a list of words and times.
- [9:27](https://www.youtube.com/watch?v=3ELRISn7FUk&t=567s) But from now on, we never have to guess.
- [9:30](https://www.youtube.com/watch?v=3ELRISn7FUk&t=570s) When the voice says ‘focus’, the word focus appears.

</details>

<details><summary><b>Build</b> (9:34 to 11:10)</summary>

- [9:37](https://www.youtube.com/watch?v=3ELRISn7FUk&t=577s) Now we have the words, the plan, the photos, and the voice.
- [9:42](https://www.youtube.com/watch?v=3ELRISn7FUk&t=582s) So we can finally build.
- [9:44](https://www.youtube.com/watch?v=3ELRISn7FUk&t=584s) Don’t ask for the whole reel yet.
- [9:46](https://www.youtube.com/watch?v=3ELRISn7FUk&t=586s) Ask for one scene.
- [9:48](https://www.youtube.com/watch?v=3ELRISn7FUk&t=588s) I ask for still frames because they are ready in seconds, while a finished video takes minutes, and most problems are easy to see in a still.
- [9:58](https://www.youtube.com/watch?v=3ELRISn7FUk&t=598s) Here’s the first attempt.
- [9:59](https://www.youtube.com/watch?v=3ELRISn7FUk&t=599s) The idea already works, but look at the big word.
- [10:03](https://www.youtube.com/watch?v=3ELRISn7FUk&t=603s) It nearly touches both edges, and it doesn’t feel connected to the statue.
- [10:08](https://www.youtube.com/watch?v=3ELRISn7FUk&t=608s) This is where most people write ‘make it better’, and Claude has to guess what better means.
- [10:15](https://www.youtube.com/watch?v=3ELRISn7FUk&t=615s) Instead, say what you see and say where you see it and tell Claude to keep everything else the same.
- [10:23](https://www.youtube.com/watch?v=3ELRISn7FUk&t=623s) Here’s the same scene after that one message.
- [10:26](https://www.youtube.com/watch?v=3ELRISn7FUk&t=626s) The word has room now.
- [10:27](https://www.youtube.com/watch?v=3ELRISn7FUk&t=627s) The statue is bigger and they belong together.
- [10:31](https://www.youtube.com/watch?v=3ELRISn7FUk&t=631s) That came from being specific, not from a magic prompt.
- [10:36](https://www.youtube.com/watch?v=3ELRISn7FUk&t=636s) When the first scene looks right, the other four are much easier because now Claude has an example to follow.
- [10:43](https://www.youtube.com/watch?v=3ELRISn7FUk&t=643s) Here they are, and I go through them the same way.
- [10:46](https://www.youtube.com/watch?v=3ELRISn7FUk&t=646s) I look for three things.
- [10:48](https://www.youtube.com/watch?v=3ELRISn7FUk&t=648s) Is anything covering the words?
- [10:50](https://www.youtube.com/watch?v=3ELRISn7FUk&t=650s) Is anything cut off?
- [10:51](https://www.youtube.com/watch?v=3ELRISn7FUk&t=651s) And is there a moment where nothing happens?
- [10:55](https://www.youtube.com/watch?v=3ELRISn7FUk&t=655s) I found one more problem in the third scene.
- [10:58](https://www.youtube.com/watch?v=3ELRISn7FUk&t=658s) The word focus was sharp before the glass even arrived, so there was nothing left to discover.
- [11:04](https://www.youtube.com/watch?v=3ELRISn7FUk&t=664s) I asked Claude to keep it blurry until the voice says ‘focus’.
- [11:08](https://www.youtube.com/watch?v=3ELRISn7FUk&t=668s) And now that moment works.

</details>

<details><summary><b>Sound and export</b> (11:10 to 13:01)</summary>

- [11:14](https://www.youtube.com/watch?v=3ELRISn7FUk&t=674s) Watch this scene without sound.
- [11:21](https://www.youtube.com/watch?v=3ELRISn7FUk&t=681s) Now watch it again with sound.
- [11:23](https://www.youtube.com/watch?v=3ELRISn7FUk&t=683s) First comes the goal.
- [11:24](https://www.youtube.com/watch?v=3ELRISn7FUk&t=684s) So tell Claude what you want and why you want it.
- [11:27](https://www.youtube.com/watch?v=3ELRISn7FUk&t=687s) It’s the same picture, but the second one feels real.
- [11:31](https://www.youtube.com/watch?v=3ELRISn7FUk&t=691s) Every time something lands, you hear it.
- [11:35](https://www.youtube.com/watch?v=3ELRISn7FUk&t=695s) I use only a few soft sounds.
- [11:37](https://www.youtube.com/watch?v=3ELRISn7FUk&t=697s) There’s a pop when something appears, a whoosh when a scene changes, and a click when something lands.
- [11:44](https://www.youtube.com/watch?v=3ELRISn7FUk&t=704s) The music sits quietly behind the voice.
- [11:47](https://www.youtube.com/watch?v=3ELRISn7FUk&t=707s) For the music, you have two choices.
- [11:50](https://www.youtube.com/watch?v=3ELRISn7FUk&t=710s) If you have an Epidemic Sound plan, Claude finds a calm track and downloads it for you, and that’s how we do it.
- [11:56](https://www.youtube.com/watch?v=3ELRISn7FUk&t=716s) Or you give Claude any music file you like, and it mixes it in for you.
- [12:02](https://www.youtube.com/watch?v=3ELRISn7FUk&t=722s) You can ask for all of it at once.
- [12:04](https://www.youtube.com/watch?v=3ELRISn7FUk&t=724s) And in the same message, I ask for the final video.
- [12:08](https://www.youtube.com/watch?v=3ELRISn7FUk&t=728s) Then you wait for a few minutes.
- [12:10](https://www.youtube.com/watch?v=3ELRISn7FUk&t=730s) For these 19 seconds, my computer needed 7 minutes because it draws 60 pictures for every second.
- [12:18](https://www.youtube.com/watch?v=3ELRISn7FUk&t=738s) Before you post it, ask Claude for one last check.
- [12:21](https://www.youtube.com/watch?v=3ELRISn7FUk&t=741s) It goes through the finished file and looks for frozen pictures, sudden jumps, and words that come too early.
- [12:29](https://www.youtube.com/watch?v=3ELRISn7FUk&t=749s) Then watch it yourself.
- [12:31](https://www.youtube.com/watch?v=3ELRISn7FUk&t=751s) Once with sound and once without.
- [12:33](https://www.youtube.com/watch?v=3ELRISn7FUk&t=753s) Claude can measure the sound, but your ears still have to make the final decision.
- [12:39](https://www.youtube.com/watch?v=3ELRISn7FUk&t=759s) And this is our finished reel.
- [12:42](https://www.youtube.com/watch?v=3ELRISn7FUk&t=762s) You are not multitasking.
- [12:45](https://www.youtube.com/watch?v=3ELRISn7FUk&t=765s) You are just switching, again and again.
- [12:49](https://www.youtube.com/watch?v=3ELRISn7FUk&t=769s) And every switch costs you your focus.
- [12:53](https://www.youtube.com/watch?v=3ELRISn7FUk&t=773s) So pick one thing and put the rest away.
- [12:57](https://www.youtube.com/watch?v=3ELRISn7FUk&t=777s) Finish it, then start the next one.

</details>

<details><summary><b>Make it your own</b> (13:01 to 13:48)</summary>

- [13:05](https://www.youtube.com/watch?v=3ELRISn7FUk&t=785s) Now you know the workflow and you can make completely different videos with it.
- [13:09](https://www.youtube.com/watch?v=3ELRISn7FUk&t=789s) All four reels from the beginning use these same seven steps.
- [13:13](https://www.youtube.com/watch?v=3ELRISn7FUk&t=793s) What changed was the world they live in.
- [13:17](https://www.youtube.com/watch?v=3ELRISn7FUk&t=797s) For the briefing reel, I chose black and red with a chess king, a leather bag, and a trophy.
- [13:23](https://www.youtube.com/watch?v=3ELRISn7FUk&t=803s) For the usage reel, I went with banknote green, torn paper, and gold coins.
- [13:28](https://www.youtube.com/watch?v=3ELRISn7FUk&t=808s) And for the last one, I used a white studio, cobalt blue, and one rough stone head.
- [13:35](https://www.youtube.com/watch?v=3ELRISn7FUk&t=815s) So, pick two colors and one family of objects and stay with them.
- [13:39](https://www.youtube.com/watch?v=3ELRISn7FUk&t=819s) If you sell coffee, that could be beans, cups, and warm brown.
- [13:44](https://www.youtube.com/watch?v=3ELRISn7FUk&t=824s) If you teach history, use maps, coins, and old paper.

</details>

<details><summary><b>Use the skill</b> (13:48 to 15:20)</summary>

- [13:52](https://www.youtube.com/watch?v=3ELRISn7FUk&t=832s) So far, I showed you every step on its own because I want you to understand why it works.
- [13:57](https://www.youtube.com/watch?v=3ELRISn7FUk&t=837s) But you don’t have to do these steps one by one.
- [13:59](https://www.youtube.com/watch?v=3ELRISn7FUk&t=839s) The skill does them for you.
- [14:01](https://www.youtube.com/watch?v=3ELRISn7FUk&t=841s) So, let me show you with the coffee idea.
- [14:04](https://www.youtube.com/watch?v=3ELRISn7FUk&t=844s) Open a new chat and write one sentence.
- [14:07](https://www.youtube.com/watch?v=3ELRISn7FUk&t=847s) ‘Make me a reel about fresh coffee.’
- [14:09](https://www.youtube.com/watch?v=3ELRISn7FUk&t=849s) That’s really all you need to begin.
- [14:12](https://www.youtube.com/watch?v=3ELRISn7FUk&t=852s) Claude writes the five lines and plans a scene for each of them.
- [14:17](https://www.youtube.com/watch?v=3ELRISn7FUk&t=857s) Then it stops and asks for your opinion.
- [14:19](https://www.youtube.com/watch?v=3ELRISn7FUk&t=859s) And this is the first of only two stops.
- [14:23](https://www.youtube.com/watch?v=3ELRISn7FUk&t=863s) When you say yes, it goes and finds the photos, cuts them out, and checks every edge.
- [14:29](https://www.youtube.com/watch?v=3ELRISn7FUk&t=869s) It picks the music as well.
- [14:31](https://www.youtube.com/watch?v=3ELRISn7FUk&t=871s) The only thing it needs from you is the recording of your voice.
- [14:35](https://www.youtube.com/watch?v=3ELRISn7FUk&t=875s) Then comes the second stop.
- [14:37](https://www.youtube.com/watch?v=3ELRISn7FUk&t=877s) Claude shows you still pictures of every scene, and you say what you would change.
- [14:42](https://www.youtube.com/watch?v=3ELRISn7FUk&t=882s) Here, the grinder was covering the words, so I asked for more room.
- [14:48](https://www.youtube.com/watch?v=3ELRISn7FUk&t=888s) After your second yes, it draws the whole video, adds the sounds, and checks the finished file.
- [14:54](https://www.youtube.com/watch?v=3ELRISn7FUk&t=894s) And this is what you get.
- [14:57](https://www.youtube.com/watch?v=3ELRISn7FUk&t=897s) Your morning coffee is probably stale.
- [15:00](https://www.youtube.com/watch?v=3ELRISn7FUk&t=900s) The flavor starts leaving the moment you grind it.
- [15:03](https://www.youtube.com/watch?v=3ELRISn7FUk&t=903s) So, buy whole beans and grind only what you need.
- [15:07](https://www.youtube.com/watch?v=3ELRISn7FUk&t=907s) Same cup, completely different morning.
- [15:12](https://www.youtube.com/watch?v=3ELRISn7FUk&t=912s) So, that was one sentence, one recording, and two answers.
- [15:17](https://www.youtube.com/watch?v=3ELRISn7FUk&t=917s) Please don’t skip those two answers because that’s where your own taste comes in.

</details>

<details><summary><b>What to remember</b> (15:20 to 16:03)</summary>

- [15:25](https://www.youtube.com/watch?v=3ELRISn7FUk&t=925s) If you only remember one thing, remember this.
- [15:28](https://www.youtube.com/watch?v=3ELRISn7FUk&t=928s) The tool isn’t what makes the video look expensive.
- [15:31](https://www.youtube.com/watch?v=3ELRISn7FUk&t=931s) The brief does it, and so do the small corrections that you’re willing to make.
- [15:36](https://www.youtube.com/watch?v=3ELRISn7FUk&t=936s) Start with five short lines.
- [15:38](https://www.youtube.com/watch?v=3ELRISn7FUk&t=938s) Give each one its own scene, and keep fixing what you see until nothing bothers you anymore.
- [15:44](https://www.youtube.com/watch?v=3ELRISn7FUk&t=944s) The skill and all the prompts are in the description and they’re free.
- [15:48](https://www.youtube.com/watch?v=3ELRISn7FUk&t=948s) Make your first reel today and tell me in the comments what it’s about.
- [15:52](https://www.youtube.com/watch?v=3ELRISn7FUk&t=952s) I’d really like to see them.

</details>

## Sources

- **The video:** [Sorry, But Your Claude Video Looks Boring (here is how to fix them + free skill)](https://www.youtube.com/watch?v=3ELRISn7FUk), by [Claude Workflows](https://www.youtube.com/@ClaudeWorkflows), 23 December 2026, 16:03. YouTube has shown it under more than one title and picture, so yours may look different.
- **The free skill:** [claude-cinematic-reels](https://github.com/ClaudeWorkflows/claude-cinematic-reels) on GitHub. These notes link to it but don’t review it.
- **Services it uses:** [Claude](https://claude.ai), the [Unsplash plugin](https://claude.com/marketplace/plugins/unsplash) and [Epidemic Sound](https://www.epidemicsound.com).
- **The prompts:** most are the creator’s own, copied from the video’s description. Three short ones (the envelope, the word focus, and ‘Give the words more room’) come from the screen or the narration. Four extra ones are marked ‘From these notes’.
- **The pictures** are frames from the video. Some are cropped, and cards the video shows at an angle were straightened.
- **The transcript** is YouTube’s automatic one, with about fifteen small mistakes corrected by hand, such as ‘real’ for ‘reel’.
