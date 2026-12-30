HALIMO NEW YEAR WEBSITE — VERSION 2
====================================

FILES
-----
index.html  -> Page content and sections
style.css   -> Colors, layout, mobile design and animations
script.js   -> Secret code, typing effect, countdown, hearts, fireworks and buttons
assets/     -> Your photos and audio files

RUN IN VISUAL STUDIO CODE
-------------------------
1. Extract this ZIP file.
2. Open the extracted HALIMO-NEW-YEAR-V2 folder in Visual Studio Code.
3. Install the "Live Server" extension.
4. Right-click index.html and choose "Open with Live Server".
5. Enter the secret code: HALIMO2027

CUSTOMIZE THE SECRET CODE
-------------------------
Open script.js and change:
const SECRET_CODE = "HALIMO2027";

Important: this is only a playful gate. It is NOT secure password protection.
The code is visible to anyone who inspects the website source.

ADD PHOTOS
----------
Put your image files in assets/ with these exact names:
- halimo-1.jpg
- halimo-2.jpg
- memory-3.jpg

If you use different names, update the src paths in index.html.
Use photos only if you have permission to share them.

ADD YOUR VOICE RECORDING
------------------------
1. Record yourself saying a greeting, for example:
   "Happy New Year, Halimo. I hope this year brings you happiness..."
2. Save/export the recording as MP3.
3. Name it: my-message.mp3
4. Put it inside assets/.
5. The voice player in the website will use it.

ADD BACKGROUND MUSIC
--------------------
Add an MP3 file you have permission to use as:
assets/music.mp3

The music starts only after the visitor presses Play music.

EDIT THE LETTER
---------------
Open script.js and edit the text inside LETTER_TEXT.
Keep the backticks (`) at the beginning and end.

CHANGE THE COUNTDOWN
--------------------
The countdown currently targets local midnight on January 1, 2027.
In script.js, edit:
const NEW_YEAR = new Date(2027, 0, 1, 0, 0, 0);

The month number is zero-based: January = 0, February = 1, etc.

PUBLISH ONLINE
--------------
You can deploy the folder using Netlify Drop or another static hosting service.
Make sure index.html, style.css, script.js and assets/ are all included.

PRIVACY NOTE
------------
A static website's secret code is not real authentication.
Do not put private information, phone numbers, addresses, or sensitive photos
on a public website. Anyone with the public link may be able to access it.
