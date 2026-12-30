# Quran and hadith

An error here costs more than any design fault, so nothing is written from memory.

## Quran
- Never a generated or cloned voice, no pitch or speed change, no echo. A real reciter, credited on screen.
- `python recite.py --words 49:12` numbers the words; choose `from` and `to`. `--reciters 49:12 8 23` lists who has word timings and who really pauses around those words.
- Quote a part whose meaning is complete, starting and ending where a pause is allowed. Many reciters join it to the rest in one breath; cutting there breaks the recitation. `recite.py` measures this and says STOP: take a reciter marked PAUSES, or a whole verse. Then listen to the first and last half second anyway.
- Read the whole verse before quoting part of it, and check that the film uses it for what it is about. If it was addressed to a particular people, do not present it as if it said something else.
- Text is Uthmani from quran.com, and the pause sign stays attached to its word. After building, compare the card with the mushaf by eye.
- Marker allowed, silent. Nothing else moves across the text.

## Hadith
- Take the text from a source, with book and number: the open `fawazahmed0/hadith-api` files on GitHub (`ara-bukhari`, `ara-muslim`, ...) or sunnah.com, then copy it by script, not by retyping.
- Outside Bukhari and Muslim, state the grading and who gave it. If weak or not found, do not use it and tell the user.
- The narrator may read a hadith; the card needs `text`, `source` ("رواه مسلم") and a complete sentence.
- Numbering differs between editions, so mention the book on screen and keep the number in your notes.

## Meaning
You are not a mufti. Keep to agreed meanings, avoid disputed rulings, and suggest the user has someone of knowledge look at the script before publishing.
