/* English / Kannada switch for the citizen pages.

   It swaps text for the Kannada below, using exact matches on the English the pages already show, so no page
   needs data attributes. Switching back restores the English. Text that comes from the server (a complaint
   description, a message already written in the complaint's language) is left as it is.

   The Kannada here is a first draft and has NOT been reviewed by a native speaker. Check it before real use. */
(function () {
  "use strict";

  const KEY = "portal_lang";

  const KN = {
    // Brand and footer
    "Raichur Grievance Tracker": "ರಾಯಚೂರು ಕುಂದುಕೊರತೆ ಟ್ರ್ಯಾಕರ್",
    "Follow-up and reminders for citizen grievances": "ನಾಗರಿಕರ ದೂರುಗಳ ಅನುಸರಣೆ ಮತ್ತು ನೆನಪೋಲೆ",
    "Made by Abhinav Reddy and Tony Madhuri. Student prototype. Not an official government system.":
      "ಅಭಿನವ್ ರೆಡ್ಡಿ ಮತ್ತು ಟೋನಿ ಮಧುರಿ ರಚಿಸಿದ್ದಾರೆ. ವಿದ್ಯಾರ್ಥಿ ಮಾದರಿ. ಇದು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ವ್ಯವಸ್ಥೆಯಲ್ಲ.",
    "Unofficial demo": "ಅನಧಿಕೃತ ಡೆಮೊ",
    "Language": "ಭಾಷೆ",
    "Install this app on your phone": "ಈ ಆ್ಯಪ್ ಅನ್ನು ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ",
    "It opens full screen with its own icon. Nothing to download from a store.": "ಇದು ತನ್ನದೇ ಐಕಾನ್‌ನೊಂದಿಗೆ ಪೂರ್ಣ ಪರದೆಯಲ್ಲಿ ತೆರೆಯುತ್ತದೆ. ಸ್ಟೋರ್‌ನಿಂದ ಏನನ್ನೂ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಕಿಲ್ಲ.",
    "Install app": "ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ",
    "Already logged in on this device": "ಈ ಸಾಧನದಲ್ಲಿ ಈಗಾಗಲೇ ಲಾಗಿನ್ ಆಗಿದೆ",
    "To use another role here, pick its tab below and log in. The logins above stay open.": "ಇಲ್ಲಿ ಬೇರೆ ಪಾತ್ರ ಬಳಸಲು, ಕೆಳಗಿನ ಅದರ ಟ್ಯಾಬ್ ಆರಿಸಿ ಲಾಗಿನ್ ಆಗಿ. ಮೇಲಿನ ಲಾಗಿನ್‌ಗಳು ಹಾಗೆಯೇ ಇರುತ್ತವೆ.",
    "Sign in as another role": "ಬೇರೆ ಪಾತ್ರದಲ್ಲಿ ಲಾಗಿನ್ ಆಗಿ",
    "How it works": "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    "Open on your phone": "ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ",
    "In Chrome: tap the menu (three dots), then Install app or Add to Home screen.": "ಕ್ರೋಮ್‌ನಲ್ಲಿ: ಮೆನು (ಮೂರು ಚುಕ್ಕೆಗಳು) ಒತ್ತಿ, ನಂತರ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ ಅಥವಾ ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ ಒತ್ತಿ.",
    "On iPhone: tap the Share icon in Safari, then Add to Home Screen.": "ಐಫೋನ್‌ನಲ್ಲಿ: ಸಫಾರಿಯಲ್ಲಿ ಶೇರ್ ಐಕಾನ್ ಒತ್ತಿ, ನಂತರ ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ಗೆ ಸೇರಿಸಿ ಒತ್ತಿ.",

    // Menus
    "Main": "ಮುಖ್ಯ",
    "Home": "ಮುಖಪುಟ",
    "Register Complaint": "ದೂರು ನೋಂದಾಯಿಸಿ",
    "Track Complaint": "ದೂರು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
    "Call Helpline": "ಹೆಲ್ಪ್‌ಲೈನ್‌ಗೆ ಕರೆ ಮಾಡಿ",
    "Status": "ಸ್ಥಿತಿ",
    "Call the Helpline": "ಹೆಲ್ಪ್‌ಲೈನ್‌ಗೆ ಕರೆ ಮಾಡಿ",
    "Call the": "ಹೆಲ್ಪ್‌ಲೈನ್‌ಗೆ",
    "Helpline": "ಕರೆ ಮಾಡಿ",
    "Talk to the AI assistant. Say your problem, and it registers the complaint and reads back the complaint ID.": "ಎಐ ಸಹಾಯಕರೊಂದಿಗೆ ಮಾತನಾಡಿ. ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ಹೇಳಿ, ಅದು ದೂರು ನೋಂದಾಯಿಸಿ ದೂರು ಸಂಖ್ಯೆಯನ್ನು ಓದಿ ಹೇಳುತ್ತದೆ.",
    "AI helpline": "ಎಐ ಹೆಲ್ಪ್‌ಲೈನ್",
    "An AI assistant, not a government officer. Student demo with invented data.": "ಇದು ಎಐ ಸಹಾಯಕ, ಸರ್ಕಾರಿ ಅಧಿಕಾರಿ ಅಲ್ಲ. ಕಾಲ್ಪನಿಕ ಮಾಹಿತಿಯ ವಿದ್ಯಾರ್ಥಿ ಡೆಮೊ.",
    "Not on a call": "ಕರೆಯಲ್ಲಿ ಇಲ್ಲ",
    "Start call": "ಕರೆ ಪ್ರಾರಂಭಿಸಿ",
    "Call again": "ಮತ್ತೆ ಕರೆ ಮಾಡಿ",
    "End call": "ಕರೆ ಮುಗಿಸಿ",
    "Speak now": "ಈಗ ಮಾತನಾಡಿ",
    "Hear that again": "ಮತ್ತೆ ಕೇಳಿ",
    "Type what you would say": "ನೀವು ಹೇಳುವುದನ್ನು ಟೈಪ್ ಮಾಡಿ",
    "Assistant": "ಸಹಾಯಕ",
    "You": "ನೀವು",
    "My complaint and the answer": "ನನ್ನ ದೂರು ಮತ್ತು ಉತ್ತರ",
    "What you told the assistant, and what it will do.": "ನೀವು ಸಹಾಯಕರಿಗೆ ಹೇಳಿದ್ದು ಮತ್ತು ಅದು ಏನು ಮಾಡುತ್ತದೆ.",
    "Nothing yet. Start the call and tell the assistant your problem. Your complaint, its ID, and how many days it should take will show here, and the assistant will say them out loud.": "ಇನ್ನೂ ಏನೂ ಇಲ್ಲ. ಕರೆ ಪ್ರಾರಂಭಿಸಿ ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ಸಹಾಯಕರಿಗೆ ಹೇಳಿ. ನಿಮ್ಮ ದೂರು, ಅದರ ಸಂಖ್ಯೆ ಮತ್ತು ಎಷ್ಟು ದಿನ ಬೇಕಾಗುತ್ತದೆ ಎಂಬುದು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ, ಮತ್ತು ಸಹಾಯಕ ಅದನ್ನು ಗಟ್ಟಿಯಾಗಿ ಹೇಳುತ್ತದೆ.",
    "Speech is turned into text by your browser (Chrome or Edge work best). English works best. Kannada is available, but Kannada speech recognition is less reliable, so you can always type instead.": "ನಿಮ್ಮ ಬ್ರೌಸರ್ ಮಾತನ್ನು ಪಠ್ಯವಾಗಿ ಪರಿವರ್ತಿಸುತ್ತದೆ (Chrome ಅಥವಾ Edge ಉತ್ತಮ). ಇಂಗ್ಲಿಷ್ ಉತ್ತಮವಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಕನ್ನಡ ಲಭ್ಯವಿದೆ, ಆದರೆ ಕನ್ನಡ ಮಾತು ಗುರುತಿಸುವಿಕೆ ಕಡಿಮೆ ನಿಖರ, ಆದ್ದರಿಂದ ಯಾವಾಗಲೂ ಟೈಪ್ ಮಾಡಬಹುದು.",
    "Complaint you asked about": "ನೀವು ಕೇಳಿದ ದೂರು",
    "Complaint registered. ID": "ದೂರು ನೋಂದಾಯಿಸಲಾಗಿದೆ. ಸಂಖ್ಯೆ",
    "Within 1 day": "1 ದಿನದ ಒಳಗೆ",
    "Sent to": "ಕಳುಹಿಸಿದ ಕಚೇರಿ",
    "Assistant is speaking": "ಸಹಾಯಕ ಮಾತನಾಡುತ್ತಿದ್ದಾರೆ",
    "Listening. Please speak": "ಕೇಳುತ್ತಿದ್ದೇನೆ. ದಯವಿಟ್ಟು ಮಾತನಾಡಿ",
    "Connecting": "ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ",
    "Type your reply below, or press Speak now": "ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ, ಅಥವಾ ಈಗ ಮಾತನಾಡಿ ಒತ್ತಿ",
    "Send": "ಕಳುಹಿಸಿ",
    "Type your reply below": "ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ",
    "This browser cannot listen, so type your replies below. The assistant still speaks.": "ಈ ಬ್ರೌಸರ್ ಕೇಳಲು ಸಾಧ್ಯವಿಲ್ಲ, ಆದ್ದರಿಂದ ನಿಮ್ಮ ಉತ್ತರಗಳನ್ನು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ. ಸಹಾಯಕ ಇನ್ನೂ ಮಾತನಾಡುತ್ತದೆ.",
    "The microphone is blocked. Allow it for this site, or type your reply below.": "ಮೈಕ್ರೊಫೋನ್ ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ. ಈ ಸೈಟ್‌ಗೆ ಅನುಮತಿಸಿ, ಅಥವಾ ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
    "This browser could not listen. Type your reply below.": "ಈ ಬ್ರೌಸರ್‌ಗೆ ಕೇಳಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
    "Call ended. Your complaint stays on the right.": "ಕರೆ ಮುಗಿಯಿತು. ನಿಮ್ಮ ದೂರು ಬಲಭಾಗದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ.",
    "Start Voice Call": "ವಾಯ್ಸ್ ಕರೆ ಪ್ರಾರಂಭಿಸಿ",
    "End Call": "ಕರೆ ಮುಗಿಸಿ",
    "Mute": "ಮ್ಯೂಟ್",
    "Unmute": "ಅನ್‌ಮ್ಯೂಟ್",
    "Microphone off": "ಮೈಕ್ ಆಫ್ ಆಗಿದೆ",
    "Microphone paused while I speak": "ನಾನು ಮಾತನಾಡುವಾಗ ಮೈಕ್ ನಿಲ್ಲಿಸಲಾಗಿದೆ",
    "Muted": "ಮ್ಯೂಟ್ ಆಗಿದೆ",
    "Listening": "ಕೇಳುತ್ತಿದ್ದೇನೆ",
    "Asking for the microphone": "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ಕೇಳಲಾಗುತ್ತಿದೆ",
    "No microphone level": "ಮೈಕ್ ಮಟ್ಟ ಲಭ್ಯವಿಲ್ಲ",
    "Microphone off. Type below": "ಮೈಕ್ ಆಫ್ ಆಗಿದೆ. ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ",
    "One moment": "ಒಂದು ಕ್ಷಣ",
    "Muted. Type your reply below, or press Unmute": "ಮ್ಯೂಟ್ ಆಗಿದೆ. ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ, ಅಥವಾ ಅನ್‌ಮ್ಯೂಟ್ ಒತ್ತಿ",
    "You (speaking)": "ನೀವು (ಮಾತನಾಡುತ್ತಿದ್ದೀರಿ)",
    "AI conversation": "ಎಐ ಸಂಭಾಷಣೆ",
    "Guided menu": "ಮಾರ್ಗದರ್ಶಿ ಮೆನು",
    "Say yes if this is correct, or tell the assistant what to change.": "ಇದು ಸರಿಯಾಗಿದ್ದರೆ ಹೌದು ಎಂದು ಹೇಳಿ, ಇಲ್ಲದಿದ್ದರೆ ಏನು ಬದಲಾಯಿಸಬೇಕೆಂದು ಸಹಾಯಕರಿಗೆ ಹೇಳಿ.",
    "Check your complaint": "ನಿಮ್ಮ ದೂರನ್ನು ಪರಿಶೀಲಿಸಿ",
    "Place": "ಸ್ಥಳ",
    "Waiting for your OK": "ನಿಮ್ಮ ಒಪ್ಪಿಗೆಗಾಗಿ ಕಾಯುತ್ತಿದೆ",
    "Press Start Voice Call and speak in your own words. Your words appear here as you speak.": "ವಾಯ್ಸ್ ಕರೆ ಪ್ರಾರಂಭಿಸಿ ಒತ್ತಿ, ನಿಮ್ಮ ಮಾತಿನಲ್ಲಿ ಹೇಳಿ. ನೀವು ಹೇಳುವ ಮಾತುಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
    "This server has no AI key, so the assistant uses simple spoken menus instead of free conversation.": "ಈ ಸರ್ವರ್‌ನಲ್ಲಿ ಎಐ ಕೀ ಇಲ್ಲ, ಆದ್ದರಿಂದ ಸಹಾಯಕ ಮುಕ್ತ ಸಂಭಾಷಣೆಯ ಬದಲು ಸರಳ ಮಾತಿನ ಮೆನುಗಳನ್ನು ಬಳಸುತ್ತದೆ.",
    "Services": "ಸೇವೆಗಳು",
    "How It Works": "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    "Your account": "ನಿಮ್ಮ ಖಾತೆ",
    "Your details": "ನಿಮ್ಮ ವಿವರಗಳು",
    "Log out": "ಲಾಗ್ ಔಟ್",
    "Name": "ಹೆಸರು",
    "Mobile": "ಮೊಬೈಲ್",
    "Address": "ವಿಳಾಸ",
    "Zone": "ವಲಯ (ತಾಲೂಕು)",
    "Ward": "ವಾರ್ಡ್",
    "Sign-up": "ನೋಂದಣಿ",
    "User sign-up": "ಬಳಕೆದಾರ ನೋಂದಣಿ",
    "Worker sign-up": "ಕಾರ್ಮಿಕ ನೋಂದಣಿ",
    "Officer sign-up": "ಅಧಿಕಾರಿ ನೋಂದಣಿ",
    "User Sign-up": "ಬಳಕೆದಾರ ನೋಂದಣಿ",
    "Worker Sign-up": "ಕಾರ್ಮಿಕ ನೋಂದಣಿ",
    "Officer Sign-up": "ಅಧಿಕಾರಿ ನೋಂದಣಿ",

    // First screen
    "Registered once": "ಒಮ್ಮೆ ನೋಂದಣಿ",
    "Auto reminders": "ಸ್ವಯಂ ನೆನಪೋಲೆ",
    "Escalated on time": "ಸಮಯಕ್ಕೆ ಮೇಲ್ಮಟ್ಟಕ್ಕೆ",
    "Your voice matters": "ನಿಮ್ಮ ಧ್ವನಿ ಮುಖ್ಯ",
    "Choose how to log in": "ಲಾಗಿನ್ ಮಾಡುವ ವಿಧಾನ ಆಯ್ಕೆಮಾಡಿ",
    "User Login": "ಬಳಕೆದಾರ ಲಾಗಿನ್",
    "Worker Login": "ಕಾರ್ಮಿಕ ಲಾಗಿನ್",
    "Officer Login": "ಅಧಿಕಾರಿ ಲಾಗಿನ್",
    "Mobile number": "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    "Enter your 10-digit mobile number": "ನಿಮ್ಮ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ",
    "You get a 6-digit code by SMS or WhatsApp on this number. If it is not set up on the server, the code appears here instead.":
      "ಈ ಸಂಖ್ಯೆಗೆ SMS ಅಥವಾ WhatsApp ಮೂಲಕ 6 ಅಂಕಿಯ ಕೋಡ್ ಬರುತ್ತದೆ. ಸರ್ವರ್‌ನಲ್ಲಿ ಇದು ಸಿದ್ಧವಿಲ್ಲದಿದ್ದರೆ ಕೋಡ್ ಇಲ್ಲಿಯೇ ಕಾಣಿಸುತ್ತದೆ.",
    "Workers get a 6-digit code by SMS or WhatsApp on this number. If it is not set up on the server, the code appears here instead.":
      "ಕಾರ್ಮಿಕರಿಗೆ ಈ ಸಂಖ್ಯೆಗೆ SMS ಅಥವಾ WhatsApp ಮೂಲಕ 6 ಅಂಕಿಯ ಕೋಡ್ ಬರುತ್ತದೆ. ಸರ್ವರ್‌ನಲ್ಲಿ ಇದು ಸಿದ್ಧವಿಲ್ಲದಿದ್ದರೆ ಕೋಡ್ ಇಲ್ಲಿಯೇ ಕಾಣಿಸುತ್ತದೆ.",
    "Send me a code": "ನನಗೆ ಕೋಡ್ ಕಳುಹಿಸಿ",
    "Sign up as a citizen": "ನಾಗರಿಕರಾಗಿ ನೋಂದಾಯಿಸಿ",
    "Prefer WhatsApp?": "ವಾಟ್ಸಾಪ್ ಇಷ್ಟವೇ?",
    "Chat with us on WhatsApp": "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಚಾಟ್ ಮಾಡಿ",
    "Code": "ಕೋಡ್",
    "Enter the 6-digit code": "6 ಅಂಕಿಯ ಕೋಡ್ ನಮೂದಿಸಿ",
    "Log in": "ಲಾಗಿನ್",
    "Use a different mobile number": "ಬೇರೆ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಬಳಸಿ",
    "Don't have an account?": "ಖಾತೆ ಇಲ್ಲವೇ?",
    "Click here to sign up": "ನೋಂದಾಯಿಸಲು ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ",
    "Sign up as a worker": "ಕಾರ್ಮಿಕರಾಗಿ ನೋಂದಾಯಿಸಿ",
    "New worker?": "ಹೊಸ ಕಾರ್ಮಿಕರೇ?",
    "Username": "ಬಳಕೆದಾರ ಹೆಸರು",
    "Your officer username": "ನಿಮ್ಮ ಅಧಿಕಾರಿ ಬಳಕೆದಾರ ಹೆಸರು",
    "Password": "ಪಾಸ್‌ವರ್ಡ್",
    "Officer logins end at midnight every day (India time).": "ಅಧಿಕಾರಿ ಲಾಗಿನ್ ಪ್ರತಿದಿನ ಮಧ್ಯರಾತ್ರಿ (ಭಾರತೀಯ ಸಮಯ) ಮುಕ್ತಾಯವಾಗುತ್ತದೆ.",
    "New officer?": "ಹೊಸ ಅಧಿಕಾರಿಯೇ?",
    "How the portal works": "ಪೋರ್ಟಲ್ ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    "Previous": "ಹಿಂದಿನದು",
    "Next": "ಮುಂದಿನದು",

    // Sign-up
    "Enter your details below to create your account.": "ಖಾತೆ ರಚಿಸಲು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಕೆಳಗೆ ನಮೂದಿಸಿ.",
    "Fields marked with": "ಗುರುತಿಸಿದ ಕ್ಷೇತ್ರಗಳು",
    "are mandatory": "ಕಡ್ಡಾಯ",
    "Enter your name": "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
    "House No. / Street / Area": "ಮನೆ ಸಂಖ್ಯೆ / ರಸ್ತೆ / ಪ್ರದೇಶ",
    "Used to find your zone. Include your area name.": "ನಿಮ್ಮ ತಾಲೂಕನ್ನು ಗುರುತಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ. ನಿಮ್ಮ ಪ್ರದೇಶದ ಹೆಸರನ್ನು ಸೇರಿಸಿ.",
    "Loading zones ...": "ವಲಯಗಳು ಲೋಡ್ ಆಗುತ್ತಿವೆ ...",
    "Select a zone ...": "ವಲಯ ಆಯ್ಕೆಮಾಡಿ ...",
    "Ward / Area": "ವಾರ್ಡ್ / ಪ್ರದೇಶ",
    "Select a zone first": "ಮೊದಲು ವಲಯ ಆಯ್ಕೆಮಾಡಿ",
    "Select your ward ...": "ನಿಮ್ಮ ವಾರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ ...",
    "Country": "ದೇಶ",
    "State": "ರಾಜ್ಯ",
    "District": "ಜಿಲ್ಲೆ",
    "You log in with a code to this number.": "ಈ ಸಂಖ್ಯೆಗೆ ಬರುವ ಕೋಡ್‌ನಿಂದ ನೀವು ಲಾಗಿನ್ ಮಾಡುತ್ತೀರಿ.",
    "Reset": "ಮರುಹೊಂದಿಸಿ",
    "Submit": "ಸಲ್ಲಿಸಿ",
    "Already signed up?": "ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಿದ್ದೀರಾ?",
    "Log in with your mobile number": "ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಲಾಗಿನ್ ಮಾಡಿ",

    // Home
    "Report water, road, health, sanitation and police problems. Follow every step and get reminders until it is resolved.":
      "ನೀರು, ರಸ್ತೆ, ಆರೋಗ್ಯ, ನೈರ್ಮಲ್ಯ ಮತ್ತು ಪೊಲೀಸ್ ಸಮಸ್ಯೆಗಳನ್ನು ದೂರು ನೀಡಿ. ಪ್ರತಿ ಹಂತವನ್ನು ಗಮನಿಸಿ, ಪರಿಹಾರವಾಗುವವರೆಗೆ ನೆನಪೋಲೆ ಪಡೆಯಿರಿ.",
    "Common Services": "ಸಾಮಾನ್ಯ ಸೇವೆಗಳು",
    "Report a problem to the right department of Raichur district.": "ರಾಯಚೂರು ಜಿಲ್ಲೆಯ ಸರಿಯಾದ ಇಲಾಖೆಗೆ ಸಮಸ್ಯೆಯನ್ನು ತಿಳಿಸಿ.",
    "Register a complaint": "ದೂರು ನೋಂದಾಯಿಸಿ",
    "Drinking Water": "ಕುಡಿಯುವ ನೀರು",
    "No water, low pressure, a broken pipe or dirty water.": "ನೀರು ಬರುತ್ತಿಲ್ಲ, ಕಡಿಮೆ ಒತ್ತಡ, ಒಡೆದ ಪೈಪ್ ಅಥವಾ ಕೊಳಕು ನೀರು.",
    "Roads and Potholes": "ರಸ್ತೆ ಮತ್ತು ಗುಂಡಿಗಳು",
    "A damaged road, pothole or blocked footpath.": "ಹಾಳಾದ ರಸ್ತೆ, ಗುಂಡಿ ಅಥವಾ ಅಡ್ಡಿಯಾದ ಪಾದಚಾರಿ ಮಾರ್ಗ.",
    "Streetlights": "ಬೀದಿ ದೀಪಗಳು",
    "A streetlight that is off, flickering or damaged.": "ಆರಿರುವ, ಮಿನುಗುವ ಅಥವಾ ಹಾಳಾದ ಬೀದಿ ದೀಪ.",
    "Sanitation and Drains": "ನೈರ್ಮಲ್ಯ ಮತ್ತು ಚರಂಡಿಗಳು",
    "Garbage not collected, a blocked drain or a local tax issue.": "ಕಸ ಸಂಗ್ರಹವಾಗಿಲ್ಲ, ಚರಂಡಿ ಕಟ್ಟಿಕೊಂಡಿದೆ ಅಥವಾ ಸ್ಥಳೀಯ ತೆರಿಗೆ ಸಮಸ್ಯೆ.",
    "Health and Hospitals": "ಆರೋಗ್ಯ ಮತ್ತು ಆಸ್ಪತ್ರೆಗಳು",
    "A problem at a government hospital or health centre.": "ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ ಅಥವಾ ಆರೋಗ್ಯ ಕೇಂದ್ರದಲ್ಲಿನ ಸಮಸ್ಯೆ.",
    "Police Complaint": "ಪೊಲೀಸ್ ದೂರು",
    "Cybercrime, fraud, lost property or traffic. We only register and track it.":
      "ಸೈಬರ್ ಅಪರಾಧ, ವಂಚನೆ, ಕಳೆದುಹೋದ ವಸ್ತು ಅಥವಾ ಸಂಚಾರ. ನಾವು ನೋಂದಣಿ ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್ ಮಾತ್ರ ಮಾಡುತ್ತೇವೆ.",
    "Your complaints in numbers": "ನಿಮ್ಮ ದೂರುಗಳ ಸಂಖ್ಯೆ",
    "Your Complaints in Numbers": "ನಿಮ್ಮ ದೂರುಗಳ ಸಂಖ್ಯೆ",
    "From your account. Updates on its own.": "ನಿಮ್ಮ ಖಾತೆಯಿಂದ. ತಾನಾಗಿಯೇ ನವೀಕರಣವಾಗುತ್ತದೆ.",
    "Registered": "ನೋಂದಾಯಿತ",
    "In progress": "ಪ್ರಗತಿಯಲ್ಲಿದೆ",
    "Waiting for you": "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಗಾಗಿ ಕಾಯುತ್ತಿದೆ",
    "Resolved": "ಪರಿಹಾರವಾಗಿದೆ",
    "From complaint to resolution, in four simple steps.": "ದೂರಿನಿಂದ ಪರಿಹಾರದವರೆಗೆ, ನಾಲ್ಕು ಸರಳ ಹಂತಗಳಲ್ಲಿ.",
    "1. Register": "1. ನೋಂದಾಯಿಸಿ",
    "Describe the problem in English or Kannada. Add a photo or document if you have one.":
      "ಸಮಸ್ಯೆಯನ್ನು ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ವಿವರಿಸಿ. ಫೋಟೋ ಅಥವಾ ದಾಖಲೆ ಇದ್ದರೆ ಸೇರಿಸಿ.",
    "2. Auto-route": "2. ಸ್ವಯಂ ರವಾನೆ",
    "It goes to the right department and officer for your area.": "ಅದು ನಿಮ್ಮ ಪ್ರದೇಶದ ಸರಿಯಾದ ಇಲಾಖೆ ಮತ್ತು ಅಧಿಕಾರಿಗೆ ಹೋಗುತ್ತದೆ.",
    "3. Track and get reminders": "3. ಟ್ರ್ಯಾಕ್ ಮಾಡಿ, ನೆನಪೋಲೆ ಪಡೆಯಿರಿ",
    "See the status and history. Reminders go out before the time limit ends.":
      "ಸ್ಥಿತಿ ಮತ್ತು ಇತಿಹಾಸ ನೋಡಿ. ಕಾಲಮಿತಿ ಮುಗಿಯುವ ಮೊದಲು ನೆನಪೋಲೆ ಹೋಗುತ್ತದೆ.",
    "4. Escalate or resolve": "4. ಮೇಲಕ್ಕೆ ಕಳುಹಿಸಿ ಅಥವಾ ಪರಿಹರಿಸಿ",
    "If the time limit passes, it moves up to the next officer. You confirm the fix.":
      "ಕಾಲಮಿತಿ ಮೀರಿದರೆ ಅದು ಮುಂದಿನ ಅಧಿಕಾರಿಗೆ ಹೋಗುತ್ತದೆ. ಪರಿಹಾರವನ್ನು ನೀವು ದೃಢೀಕರಿಸುತ್ತೀರಿ.",
    "Your Complaints": "ನಿಮ್ಮ ದೂರುಗಳು",
    "When an officer marks a complaint resolved, confirm here whether the problem is fixed.":
      "ಅಧಿಕಾರಿ ದೂರನ್ನು ಪರಿಹಾರವಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿದಾಗ, ಸಮಸ್ಯೆ ಸರಿಯಾಗಿದೆಯೇ ಎಂದು ಇಲ್ಲಿ ದೃಢೀಕರಿಸಿ.",
    "Live": "ಲೈವ್",
    "You have not registered a complaint yet.": "ನೀವು ಇನ್ನೂ ದೂರು ನೋಂದಾಯಿಸಿಲ್ಲ.",
    "You have not registered a complaint yet. Your complaints will appear here.": "ನೀವು ಇನ್ನೂ ದೂರು ನೋಂದಾಯಿಸಿಲ್ಲ. ನಿಮ್ಮ ದೂರುಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",

    // Register
    "Tell us what is wrong. The complaint goes to the officer for your field and ward.":
      "ಏನು ತೊಂದರೆ ಎಂದು ತಿಳಿಸಿ. ದೂರು ನಿಮ್ಮ ಪ್ರದೇಶದ ಸಂಬಂಧಪಟ್ಟ ಅಧಿಕಾರಿಗೆ ಹೋಗುತ್ತದೆ.",
    "Today": "ಇಂದು",
    "Type of complaint": "ದೂರಿನ ಪ್ರಕಾರ",
    "Emergency": "ತುರ್ತು",
    "Fire, rescue, gas leak, a fallen live wire or anyone in danger right now.":
      "ಬೆಂಕಿ, ರಕ್ಷಣೆ, ಅನಿಲ ಸೋರಿಕೆ, ಬಿದ್ದ ವಿದ್ಯುತ್ ತಂತಿ ಅಥವಾ ಈಗ ಅಪಾಯದಲ್ಲಿರುವ ಯಾರಾದರೂ.",
    "Not emergency": "ತುರ್ತು ಅಲ್ಲ",
    "Water, drains, garbage, roads and other everyday civic problems.": "ನೀರು, ಚರಂಡಿ, ಕಸ, ರಸ್ತೆ ಮತ್ತು ಇತರ ದೈನಂದಿನ ನಾಗರಿಕ ಸಮಸ್ಯೆಗಳು.",
    "Police complaint": "ಪೊಲೀಸ್ ದೂರು",
    "Cybercrime, fraud, lost property, traffic and public safety. We only register and track it.":
      "ಸೈಬರ್ ಅಪರಾಧ, ವಂಚನೆ, ಕಳೆದುಹೋದ ವಸ್ತು, ಸಂಚಾರ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಸುರಕ್ಷತೆ. ನಾವು ನೋಂದಣಿ ಮತ್ತು ಟ್ರ್ಯಾಕಿಂಗ್ ಮಾತ್ರ ಮಾಡುತ್ತೇವೆ.",
    "If a life is at risk, call 112 first. Then fill in this form so the right officer sees it.":
      "ಜೀವಕ್ಕೆ ಅಪಾಯವಿದ್ದರೆ ಮೊದಲು 112ಗೆ ಕರೆ ಮಾಡಿ. ನಂತರ ಸರಿಯಾದ ಅಧಿಕಾರಿಗೆ ಕಾಣುವಂತೆ ಈ ನಮೂನೆ ಭರ್ತಿ ಮಾಡಿ.",
    "Choose the problem": "ಸಮಸ್ಯೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    "Photos of the problem": "ಸಮಸ್ಯೆಯ ಫೋಟೋಗಳು",
    "Photos of the problem (optional)": "ಸಮಸ್ಯೆಯ ಫೋಟೋಗಳು (ಐಚ್ಛಿಕ)",
    "Optional. Add up to 3 photos if you have them. JPEG, PNG or WebP. Large photos are made smaller on your phone before they are sent.":
      "ಐಚ್ಛಿಕ. ನಿಮ್ಮ ಬಳಿ ಇದ್ದರೆ 3 ಫೋಟೋಗಳವರೆಗೆ ಸೇರಿಸಿ. JPEG, PNG ಅಥವಾ WebP. ದೊಡ್ಡ ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಚಿಕ್ಕದಾಗಿಸಲಾಗುತ್ತದೆ.",
    "Photos and documents": "ಫೋಟೋಗಳು ಮತ್ತು ದಾಖಲೆಗಳು",
    "Upload 3 photos. JPEG, PNG or WebP. Large photos are made smaller on your phone before they are sent.":
      "3 ಫೋಟೋಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. JPEG, PNG ಅಥವಾ WebP. ದೊಡ್ಡ ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಚಿಕ್ಕದಾಗಿಸಲಾಗುತ್ತದೆ.",
    "0 of 3 photos added": "3 ರಲ್ಲಿ 0 ಫೋಟೋ ಸೇರಿಸಲಾಗಿದೆ",
    "Address of the problem": "ಸಮಸ್ಯೆಯ ವಿಳಾಸ",
    "+ Add address": "+ ವಿಳಾಸ ಸೇರಿಸಿ",
    "Add a new address": "ಹೊಸ ವಿಳಾಸ ಸೇರಿಸಿ",
    "Full name": "ಪೂರ್ಣ ಹೆಸರು",
    "House, flat or building": "ಮನೆ, ಫ್ಲ್ಯಾಟ್ ಅಥವಾ ಕಟ್ಟಡ",
    "For example: No. 12, Ground floor": "ಉದಾಹರಣೆ: ಸಂಖ್ಯೆ 12, ನೆಲ ಮಹಡಿ",
    "Street or road": "ರಸ್ತೆ",
    "For example: 4th Main Road": "ಉದಾಹರಣೆ: 4ನೇ ಮುಖ್ಯ ರಸ್ತೆ",
    "Area": "ಪ್ರದೇಶ",
    "For example: Super Market area": "ಉದಾಹರಣೆ: ಸೂಪರ್ ಮಾರ್ಕೆಟ್ ಪ್ರದೇಶ",
    "City": "ನಗರ",
    "Landmark": "ಗುರುತು ಸ್ಥಳ",
    "For example: opposite the bus stop": "ಉದಾಹರಣೆ: ಬಸ್ ನಿಲ್ದಾಣದ ಎದುರು",
    "Cancel": "ರದ್ದುಮಾಡಿ",
    "Use this address": "ಈ ವಿಳಾಸ ಬಳಸಿ",
    "Describe the problem": "ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಿ",
    "For example: no water has come to our street for three days.": "ಉದಾಹರಣೆ: ನಮ್ಮ ರಸ್ತೆಗೆ ಮೂರು ದಿನಗಳಿಂದ ನೀರು ಬಂದಿಲ್ಲ.",
    "of 2000 characters. Say where the problem is and since when.": "/ 2000 ಅಕ್ಷರಗಳು. ಸಮಸ್ಯೆ ಎಲ್ಲಿದೆ ಮತ್ತು ಯಾವಾಗಿನಿಂದ ಎಂದು ತಿಳಿಸಿ.",
    "Use the local model to help sort the complaint, if it is running on this computer":
      "ಈ ಕಂಪ್ಯೂಟರ್‌ನಲ್ಲಿ ಚಾಲನೆಯಲ್ಲಿದ್ದರೆ, ದೂರನ್ನು ವರ್ಗೀಕರಿಸಲು ಸ್ಥಳೀಯ ಮಾದರಿಯನ್ನು ಬಳಸಿ",
    "Your complaint is registered. Complaint ID:": "ನಿಮ್ಮ ದೂರು ನೋಂದಾಯಿಸಲಾಗಿದೆ. ದೂರು ಐಡಿ:",
    "Keep this complaint ID. Use it on Track Complaint to follow your complaint.":
      "ಈ ದೂರು ಐಡಿಯನ್ನು ಇಟ್ಟುಕೊಳ್ಳಿ. ದೂರನ್ನು ಹಿಂಬಾಲಿಸಲು 'ದೂರು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ' ಪುಟದಲ್ಲಿ ಬಳಸಿ.",
    "Message for you": "ನಿಮಗಾಗಿ ಸಂದೇಶ",
    "Track this complaint": "ಈ ದೂರನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
    "Register another": "ಇನ್ನೊಂದು ನೋಂದಾಯಿಸಿ",
    "Back to home": "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
    "From the agents": "ಏಜೆಂಟ್‌ಗಳಿಂದ",
    "Message from the complaint router about this complaint.": "ಈ ದೂರಿನ ಬಗ್ಗೆ ದೂರು ರೂಟರ್‌ನಿಂದ ಸಂದೇಶ.",
    "Time limits for your complaint": "ನಿಮ್ಮ ದೂರಿನ ಕಾಲಮಿತಿಗಳು",
    "What happens next": "ಮುಂದೇನಾಗುತ್ತದೆ",
    "A field worker accepts your complaint. You will see \"Allotted\" and \"Work in progress\".":
      "ಕ್ಷೇತ್ರ ಕಾರ್ಮಿಕರು ನಿಮ್ಮ ದೂರನ್ನು ಸ್ವೀಕರಿಸುತ್ತಾರೆ. ನೀವು \"ನಿಯೋಜಿತ\" ಮತ್ತು \"ಕೆಲಸ ನಡೆಯುತ್ತಿದೆ\" ಎಂದು ನೋಡುತ್ತೀರಿ.",
    "When the work is done, a code comes to your mobile. Give it to the worker only if the problem is fixed.":
      "ಕೆಲಸ ಮುಗಿದಾಗ ನಿಮ್ಮ ಮೊಬೈಲ್‌ಗೆ ಕೋಡ್ ಬರುತ್ತದೆ. ಸಮಸ್ಯೆ ಸರಿಯಾಗಿದ್ದರೆ ಮಾತ್ರ ಅದನ್ನು ಕಾರ್ಮಿಕರಿಗೆ ನೀಡಿ.",
    "If the time limit passes, the officers get a notice and the complaint moves up to the next officer.":
      "ಕಾಲಮಿತಿ ಮೀರಿದರೆ ಅಧಿಕಾರಿಗಳಿಗೆ ಸೂಚನೆ ಹೋಗುತ್ತದೆ ಮತ್ತು ದೂರು ಮುಂದಿನ ಅಧಿಕಾರಿಗೆ ಹೋಗುತ್ತದೆ.",
    "Your complaints": "ನಿಮ್ಮ ದೂರುಗಳು",
    "Loading ...": "ಲೋಡ್ ಆಗುತ್ತಿದೆ ...",
    "Completed": "ಪೂರ್ಣಗೊಂಡಿದೆ",
    "Not completed": "ಪೂರ್ಣಗೊಂಡಿಲ್ಲ",
    "None yet": "ಇನ್ನೂ ಇಲ್ಲ",

    // Heading used on every page: "Every Complaint Followed Up" + "for Every Taluk in" + "Raichur".
    // Kannada puts the place first, so the last piece carries the whole second line.
    "Every Complaint Followed Up": "ಪ್ರತಿ ದೂರಿಗೂ ಅನುಸರಣೆ",
    "for Every Taluk in": "",
    "Raichur": "ರಾಯಚೂರಿನ ಪ್ರತಿ ತಾಲೂಕಿಗೂ",

    // Photos, documents and form messages
    "Documents or photos (optional)": "ದಾಖಲೆಗಳು ಅಥವಾ ಫೋಟೋಗಳು (ಐಚ್ಛಿಕ)",
    "You may add up to 3 files: JPEG, PNG, WebP or PDF, each under 4 MB. Do not add anything you do not want the police station to see.":
      "ನೀವು 3 ಫೈಲ್‌ಗಳವರೆಗೆ ಸೇರಿಸಬಹುದು: JPEG, PNG, WebP ಅಥವಾ PDF, ಪ್ರತಿಯೊಂದು 4 MB ಒಳಗೆ. ಪೊಲೀಸ್ ಠಾಣೆ ನೋಡಬಾರದು ಎಂದುಕೊಳ್ಳುವುದನ್ನು ಸೇರಿಸಬೇಡಿ.",
    "Add photo": "ಫೋಟೋ ಸೇರಿಸಿ",
    "Add file": "ಫೈಲ್ ಸೇರಿಸಿ",
    "Change": "ಬದಲಾಯಿಸಿ",
    "Your registered address": "ನೀವು ನೋಂದಾಯಿಸಿದ ವಿಳಾಸ",
    "Problem": "ಸಮಸ್ಯೆ",
    "Not given": "ನೀಡಿಲ್ಲ",
    "Write a note first.": "ಮೊದಲು ಟಿಪ್ಪಣಿ ಬರೆಯಿರಿ.",
    "Add 3 photos of the problem.": "ಸಮಸ್ಯೆಯ 3 ಫೋಟೋಗಳನ್ನು ಸೇರಿಸಿ.",

    // Track page
    "Open. Being handled.": "ತೆರೆದಿದೆ. ನಿರ್ವಹಣೆಯಲ್ಲಿದೆ.",
    "Allotted": "ನಿಯೋಜಿತ",
    "Waiting for a worker": "ಕಾರ್ಮಿಕರಿಗಾಗಿ ಕಾಯುತ್ತಿದೆ",
    "Work in progress": "ಕೆಲಸ ನಡೆಯುತ್ತಿದೆ",
    "The worker is on it": "ಕಾರ್ಮಿಕರು ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದಾರೆ",
    "Not yet": "ಇನ್ನೂ ಇಲ್ಲ",
    "Problem fixed": "ಸಮಸ್ಯೆ ಪರಿಹಾರವಾಗಿದೆ",
    "Confirm the fix below": "ಕೆಳಗೆ ಪರಿಹಾರವನ್ನು ದೃಢೀಕರಿಸಿ",
    "Waiting for you": "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಗಾಗಿ ಕಾಯುತ್ತಿದೆ",
    "Department": "ಇಲಾಖೆ",
    "Time limit": "ಕಾಲಮಿತಿ",
    "Zone and ward": "ವಲಯ ಮತ್ತು ವಾರ್ಡ್",
    "Taluk and ward": "ತಾಲೂಕು ಮತ್ತು ವಾರ್ಡ್",
    "Worker": "ಕಾರ್ಮಿಕ",
    "Not allotted yet": "ಇನ್ನೂ ನಿಯೋಜಿಸಿಲ್ಲ",
    "Office in charge": "ಜವಾಬ್ದಾರಿ ಕಚೇರಿ",
    "Officer": "ಅಧಿಕಾರಿ",
    "Registered on": "ನೋಂದಾಯಿಸಿದ ದಿನ",
    "Landmark": "ಗುರುತು ಸ್ಥಳ",
    "None": "ಇಲ್ಲ",
    "Not recorded": "ದಾಖಲಿಸಿಲ್ಲ",
    "Not running": "ನಡೆಯುತ್ತಿಲ್ಲ",
    "Track \u2192": "ಟ್ರ್ಯಾಕ್ \u2192",
    "Close the complaint": "ದೂರನ್ನು ಮುಚ್ಚಿ",
    "Yes, it is fixed": "ಹೌದು, ಪರಿಹಾರವಾಗಿದೆ",
    "No, still not fixed": "ಇಲ್ಲ, ಇನ್ನೂ ಪರಿಹಾರವಾಗಿಲ್ಲ",
    "An officer has marked this complaint resolved. Is the problem really fixed?": "ಅಧಿಕಾರಿ ಈ ದೂರನ್ನು ಪರಿಹಾರವಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿದ್ದಾರೆ. ಸಮಸ್ಯೆ ನಿಜವಾಗಿಯೂ ಪರಿಹಾರವಾಗಿದೆಯೇ?",
    "Comment (optional)": "ಟಿಪ್ಪಣಿ (ಐಚ್ಛಿಕ)",
    "Comment": "ಟಿಪ್ಪಣಿ",
    "No messages yet.": "ಇನ್ನೂ ಸಂದೇಶಗಳಿಲ್ಲ.",
    "Code for the worker:": "ಕಾರ್ಮಿಕರಿಗೆ ಕೋಡ್:",

    // Complaint types
    "Emergency Rescue": "ತುರ್ತು ರಕ್ಷಣೆ",
    "Fire and smoke emergencies": "ಬೆಂಕಿ ಮತ್ತು ಹೊಗೆ ತುರ್ತು ಪರಿಸ್ಥಿತಿ",
    "Ambulance and medical emergencies": "ಆಂಬ್ಯುಲೆನ್ಸ್ ಮತ್ತು ವೈದ್ಯಕೀಯ ತುರ್ತು",
    "LPG gas leakage": "ಎಲ್‌ಪಿಜಿ ಅನಿಲ ಸೋರಿಕೆ",
    "Hazardous gas or chemical leakage": "ಅಪಾಯಕಾರಿ ಅನಿಲ ಅಥವಾ ರಾಸಾಯನಿಕ ಸೋರಿಕೆ",
    "Flood rescue and evacuation": "ಪ್ರವಾಹ ರಕ್ಷಣೆ ಮತ್ತು ಸ್ಥಳಾಂತರ",
    "Building collapse and trapped persons": "ಕಟ್ಟಡ ಕುಸಿತ ಮತ್ತು ಸಿಕ್ಕಿಬಿದ್ದವರು",
    "Electrical hazards and fallen live wires": "ವಿದ್ಯುತ್ ಅಪಾಯ ಮತ್ತು ಬಿದ್ದ ವಿದ್ಯುತ್ ತಂತಿಗಳು",
    "Road accidents requiring rescue": "ರಕ್ಷಣೆ ಬೇಕಾದ ರಸ್ತೆ ಅಪಘಾತ",
    "People trapped in lifts or confined spaces": "ಲಿಫ್ಟ್ ಅಥವಾ ಮುಚ್ಚಿದ ಜಾಗದಲ್ಲಿ ಸಿಕ್ಕಿಬಿದ್ದವರು",
    "Tree falls blocking access or threatening lives": "ದಾರಿ ತಡೆಯುವ ಅಥವಾ ಜೀವಕ್ಕೆ ಅಪಾಯವಾಗುವ ಮರ ಬೀಳುವಿಕೆ",
    "Drowning and water rescue": "ಮುಳುಗುವಿಕೆ ಮತ್ತು ನೀರಿನ ರಕ್ಷಣೆ",
    "Landslides and structural hazards": "ಭೂಕುಸಿತ ಮತ್ತು ರಚನಾತ್ಮಕ ಅಪಾಯ",
    "Water Supply": "ನೀರು ಪೂರೈಕೆ",
    "Drainage and Sewerage": "ಚರಂಡಿ ಮತ್ತು ಒಳಚರಂಡಿ",
    "Garbage and Sanitation": "ಕಸ ಮತ್ತು ನೈರ್ಮಲ್ಯ",
    "Roads and Footpaths": "ರಸ್ತೆ ಮತ್ತು ಪಾದಚಾರಿ ಮಾರ್ಗಗಳು",
    "Flooding and Waterlogging": "ಪ್ರವಾಹ ಮತ್ತು ನೀರು ನಿಲ್ಲುವಿಕೆ",
    "Public Health and Stray Animals": "ಸಾರ್ವಜನಿಕ ಆರೋಗ್ಯ ಮತ್ತು ಬೀದಿ ಪ್ರಾಣಿಗಳು",
    "Parks and Public Infrastructure": "ಉದ್ಯಾನ ಮತ್ತು ಸಾರ್ವಜನಿಕ ಮೂಲಸೌಕರ್ಯ",
    "Municipal Services and Taxes": "ನಗರ ಸೇವೆಗಳು ಮತ್ತು ತೆರಿಗೆಗಳು",
    "Other Complaints": "ಇತರ ದೂರುಗಳು",
    "Cybercrime and online fraud": "ಸೈಬರ್ ಅಪರಾಧ ಮತ್ತು ಆನ್‌ಲೈನ್ ವಂಚನೆ",
    "Financial fraud": "ಹಣಕಾಸು ವಂಚನೆ",
    "Lost property": "ಕಳೆದುಹೋದ ವಸ್ತು",
    "Public safety and traffic": "ಸಾರ್ವಜನಿಕ ಸುರಕ್ಷತೆ ಮತ್ತು ಸಂಚಾರ",
    "Complaint involving individuals": "ವ್ಯಕ್ತಿಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ದೂರು",
    "This system only registers and tracks your complaint. Whether an offence took place, and whether an FIR is registered, is decided only by authorised police officials.":
      "ಈ ವ್ಯವಸ್ಥೆ ನಿಮ್ಮ ದೂರನ್ನು ನೋಂದಾಯಿಸಿ ಟ್ರ್ಯಾಕ್ ಮಾತ್ರ ಮಾಡುತ್ತದೆ. ಅಪರಾಧ ನಡೆದಿದೆಯೇ ಮತ್ತು ಎಫ್‌ಐಆರ್ ದಾಖಲಿಸಬೇಕೇ ಎಂಬುದನ್ನು ಅಧಿಕೃತ ಪೊಲೀಸ್ ಅಧಿಕಾರಿಗಳು ಮಾತ್ರ ನಿರ್ಧರಿಸುತ್ತಾರೆ.",

    // Done screen and status
    "Type": "ಪ್ರಕಾರ",
    "Department": "ಇಲಾಖೆ",
    "Follow-up due": "ಅನುಸರಣೆ ಗಡುವು",
    "Language": "ಭಾಷೆ",
    "Allotted · Work in progress": "ನಿಯೋಜಿತ · ಕೆಲಸ ನಡೆಯುತ್ತಿದೆ",
    "Rejected · In progress": "ತಿರಸ್ಕೃತ · ಪ್ರಗತಿಯಲ್ಲಿದೆ",
    "Done": "ಮುಗಿದಿದೆ",
    "Now": "ಈಗ",
    "Not needed": "ಅಗತ್ಯವಿಲ್ಲ",

    // Track
    "Track Your": "ನಿಮ್ಮ ದೂರನ್ನು",
    "Complaint": "ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
    "Enter your complaint ID to see where it is, who is working on it, and its time limit.":
      "ದೂರು ಎಲ್ಲಿದೆ, ಯಾರು ಕೆಲಸ ಮಾಡುತ್ತಿದ್ದಾರೆ ಮತ್ತು ಕಾಲಮಿತಿ ಏನು ಎಂದು ನೋಡಲು ನಿಮ್ಮ ದೂರು ಐಡಿ ನಮೂದಿಸಿ.",
    "Enter your complaint ID, for example CMP-20261018-1234": "ನಿಮ್ಮ ದೂರು ಐಡಿ ನಮೂದಿಸಿ, ಉದಾಹರಣೆ CMP-20261018-1234",
    "Complaint ID": "ದೂರು ಐಡಿ",
    "Track": "ಟ್ರ್ಯಾಕ್",
    "Search above, or choose one of your complaints below.": "ಮೇಲೆ ಹುಡುಕಿ, ಅಥವಾ ಕೆಳಗಿನ ನಿಮ್ಮ ದೂರುಗಳಲ್ಲಿ ಒಂದನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    "Your complaints:": "ನಿಮ್ಮ ದೂರುಗಳು:",
    "Progress": "ಪ್ರಗತಿ",
    "Details": "ವಿವರಗಳು",
    "Your complaint": "ನಿಮ್ಮ ದೂರು",
    "Time limits from the router": "ರೂಟರ್‌ನ ಕಾಲಮಿತಿಗಳು",
    "Message from the complaint router": "ದೂರು ರೂಟರ್‌ನಿಂದ ಸಂದೇಶ",
    "History": "ಇತಿಹಾಸ",
    "Messages to you": "ನಿಮಗೆ ಬಂದ ಸಂದೇಶಗಳು",
    "Documents": "ದಾಖಲೆಗಳು",

    // Officer, worker and DC Office screens (first draft, NOT reviewed by a native speaker)
    "Action": "ಕ್ರಮ",
    "Add note": "ಟಿಪ್ಪಣಿ ಸೇರಿಸಿ",
    "Age": "ಬಾಕಿ ಅವಧಿ",
    "All": "ಎಲ್ಲಾ",
    "All complaints": "ಎಲ್ಲಾ ದೂರುಗಳು",
    "All Complaints in Numbers": "ಎಲ್ಲಾ ದೂರುಗಳು ಸಂಖ್ಯೆಗಳಲ್ಲಿ",
    "All complaints (District Head Office)": "ಎಲ್ಲಾ ದೂರುಗಳು (ಜಿಲ್ಲಾ ಮುಖ್ಯ ಕಚೇರಿ)",
    "Assigned to": "ನಿಯೋಜಿಸಲಾದವರು",
    "Avg. days to resolve": "ಪರಿಹರಿಸಲು ಸರಾಸರಿ ದಿನಗಳು",
    "Back to complaints": "ದೂರುಗಳಿಗೆ ಹಿಂತಿರುಗಿ",
    "Bars show pending complaints; the red part is overdue.": "ಪಟ್ಟಿಗಳು ಬಾಕಿ ಇರುವ ದೂರುಗಳನ್ನು ತೋರಿಸುತ್ತವೆ; ಕೆಂಪು ಭಾಗ ಗಡುವು ಮೀರಿದ್ದು.",
    "By department": "ಇಲಾಖೆಯ ಪ್ರಕಾರ",
    "By taluk": "ತಾಲೂಕಿನ ಪ್ರಕಾರ",
    "Citizen": "ನಾಗರಿಕ",
    "Click a complaint to see its details and act on it.": "ವಿವರ ನೋಡಲು ಮತ್ತು ಕ್ರಮ ಕೈಗೊಳ್ಳಲು ದೂರನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.",
    "Click one to open it.": "ತೆರೆಯಲು ಒಂದನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.",
    "Close": "ಮುಚ್ಚಿ",
    "Closed": "ಮುಚ್ಚಲಾಗಿದೆ",
    "Communication log": "ಸಂವಹನ ದಾಖಲೆ",
    "Complainant details": "ದೂರುದಾರರ ವಿವರಗಳು",
    "Complaints": "ದೂರುಗಳು",
    "Complaints assigned to you": "ನಿಮಗೆ ನಿಯೋಜಿಸಲಾದ ದೂರುಗಳು",
    "Complaints in numbers": "ದೂರುಗಳು ಸಂಖ್ಯೆಗಳಲ್ಲಿ",
    "Count of notices": "ಸೂಚನೆಗಳ ಸಂಖ್ಯೆ",
    "Days to resolve run from registration to the day the complaint was closed.": "ಪರಿಹಾರದ ದಿನಗಳನ್ನು ನೋಂದಣಿಯಿಂದ ದೂರು ಮುಚ್ಚಿದ ದಿನದವರೆಗೆ ಲೆಕ್ಕ ಹಾಕಲಾಗುತ್ತದೆ.",
    "District overview": "ಜಿಲ್ಲೆಯ ಸಾರಾಂಶ",
    "Due": "ಗಡುವು",
    "Email": "ಇಮೇಲ್",
    "Employee ID": "ಉದ್ಯೋಗಿ ಐಡಿ",
    "English": "ಇಂಗ್ಲಿಷ್",
    "Enter": "ನಮೂದಿಸಿ",
    "Escalate to next level": "ಮುಂದಿನ ಮಟ್ಟಕ್ಕೆ ಕಳುಹಿಸಿ",
    "Escalated": "ಮೇಲ್ಮಟ್ಟಕ್ಕೆ ಕಳುಹಿಸಲಾಗಿದೆ",
    "Escalated (pending)": "ಮೇಲ್ಮಟ್ಟಕ್ಕೆ ಕಳುಹಿಸಲಾಗಿದೆ (ಬಾಕಿ)",
    "Every complaint in the district: what is pending, what is late, what has moved up, and how fast things are resolved.": "ಜಿಲ್ಲೆಯ ಪ್ರತಿ ದೂರು: ಏನು ಬಾಕಿ ಇದೆ, ಏನು ತಡವಾಗಿದೆ, ಏನು ಮೇಲ್ಮಟ್ಟಕ್ಕೆ ಹೋಗಿದೆ, ಮತ್ತು ಎಷ್ಟು ವೇಗವಾಗಿ ಪರಿಹಾರವಾಗುತ್ತಿದೆ.",
    "Every follow-up message the portal wrote for this complaint. Real SMS needs an SMS provider; here they are kept in this log.": "ಈ ದೂರಿಗಾಗಿ ಪೋರ್ಟಲ್ ಬರೆದ ಪ್ರತಿ ಅನುಸರಣಾ ಸಂದೇಶ. ನಿಜವಾದ ಎಸ್‌ಎಂಎಸ್‌ಗೆ ಎಸ್‌ಎಂಎಸ್ ಸೇವಾದಾತ ಬೇಕು; ಇಲ್ಲಿ ಅವು ಈ ದಾಖಲೆಯಲ್ಲಿ ಇರುತ್ತವೆ.",
    "How far up the ladder the pending complaints are.": "ಬಾಕಿ ದೂರುಗಳು ಯಾವ ಮಟ್ಟದವರೆಗೆ ಹೋಗಿವೆ.",
    "ID": "ಐಡಿ",
    "Level": "ಮಟ್ಟ",
    "Mark resolved": "ಪರಿಹಾರವಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ",
    "Marking resolved does not close the complaint. The citizen confirms it. If the citizen says it is still not fixed, it goes to the next level.": "ಪರಿಹಾರವಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿದರೆ ದೂರು ಮುಚ್ಚುವುದಿಲ್ಲ. ನಾಗರಿಕರು ಅದನ್ನು ದೃಢೀಕರಿಸುತ್ತಾರೆ. ಇನ್ನೂ ಸರಿಯಾಗಿಲ್ಲ ಎಂದು ನಾಗರಿಕರು ಹೇಳಿದರೆ, ಅದು ಮುಂದಿನ ಮಟ್ಟಕ್ಕೆ ಹೋಗುತ್ತದೆ.",
    "No complaints yet.": "ಇನ್ನೂ ಯಾವ ದೂರುಗಳೂ ಇಲ್ಲ.",
    "Not completed in time": "ಸಮಯಕ್ಕೆ ಪೂರ್ಣಗೊಂಡಿಲ್ಲ",
    "Note (needed for every action)": "ಟಿಪ್ಪಣಿ (ಪ್ರತಿ ಕ್ರಮಕ್ಕೂ ಬೇಕು)",
    "Nothing here right now. New complaints appear here on their own.": "ಈಗ ಇಲ್ಲಿ ಏನೂ ಇಲ್ಲ. ಹೊಸ ದೂರುಗಳು ತಾನಾಗಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
    "Nothing is pending.": "ಯಾವುದೂ ಬಾಕಿ ಇಲ್ಲ.",
    "Nothing was attached.": "ಯಾವುದೂ ಲಗತ್ತಿಸಿಲ್ಲ.",
    "Notice counts": "ಸೂಚನೆಗಳ ಎಣಿಕೆ",
    "Notices": "ಸೂಚನೆಗಳು",
    "Notices received": "ಬಂದ ಸೂಚನೆಗಳು",
    "Office": "ಕಚೇರಿ",
    "Officer Dashboard": "ಅಧಿಕಾರಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    "Officer dashboard": "ಅಧಿಕಾರಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    "Officer it was with": "ಅದು ಇದ್ದ ಅಧಿಕಾರಿ",
    "Oldest pending complaints": "ಅತಿ ಹಳೆಯ ಬಾಕಿ ದೂರುಗಳು",
    "Open": "ತೆರೆದಿದೆ",
    "Overdue": "ಗಡುವು ಮೀರಿದೆ",
    "Pending": "ಬಾಕಿ",
    "Pending complaints by office": "ಕಚೇರಿಯ ಪ್ರಕಾರ ಬಾಕಿ ದೂರುಗಳು",
    "Position": "ಹುದ್ದೆ",
    "Reason given by the worker": "ಕಾರ್ಮಿಕರು ನೀಡಿದ ಕಾರಣ",
    "Refresh": "ರಿಫ್ರೆಶ್ ಮಾಡಿ",
    "Rejected by workers": "ಕಾರ್ಮಿಕರು ತಿರಸ್ಕರಿಸಿದ್ದು",
    "Reminders": "ನೆನಪೋಲೆಗಳು",
    "Reminders before a time limit ends, complaints not completed in time, and complaints a worker rejected, with the citizen's details and the officer in charge.": "ಕಾಲಮಿತಿ ಮುಗಿಯುವ ಮೊದಲಿನ ನೆನಪೋಲೆಗಳು, ಸಮಯಕ್ಕೆ ಪೂರ್ಣಗೊಳ್ಳದ ದೂರುಗಳು ಮತ್ತು ಕಾರ್ಮಿಕರು ತಿರಸ್ಕರಿಸಿದ ದೂರುಗಳು, ನಾಗರಿಕರ ವಿವರ ಮತ್ತು ಉಸ್ತುವಾರಿ ಅಧಿಕಾರಿಯೊಂದಿಗೆ.",
    "Reminders sent": "ಕಳುಹಿಸಿದ ನೆನಪೋಲೆಗಳು",
    "Route": "ಮಾರ್ಗ",
    "Run follow-up check now": "ಅನುಸರಣಾ ಪರಿಶೀಲನೆಯನ್ನು ಈಗ ನಡೆಸಿ",
    "Selected complaint": "ಆಯ್ಕೆ ಮಾಡಿದ ದೂರು",
    "Taluk": "ತಾಲೂಕು",
    "Time limits": "ಕಾಲಮಿತಿಗಳು",
    "Total no of notices received": "ಬಂದ ಒಟ್ಟು ಸೂಚನೆಗಳ ಸಂಖ್ಯೆ",
    "Total notices": "ಒಟ್ಟು ಸೂಚನೆಗಳು",
    "Unassigned": "ನಿಯೋಜನೆ ಆಗಿಲ್ಲ",
    "Updates on its own every few seconds.": "ಕೆಲವು ಸೆಕೆಂಡುಗಳಿಗೊಮ್ಮೆ ತಾನಾಗಿ ನವೀಕರಿಸುತ್ತದೆ.",
    "Urgent": "ತುರ್ತು",
    "Waiting for citizen": "ನಾಗರಿಕರ ದೃಢೀಕರಣಕ್ಕಾಗಿ ಕಾಯುತ್ತಿದೆ",
    "What was done, or why this is being passed on": "ಏನು ಮಾಡಲಾಯಿತು, ಅಥವಾ ಇದನ್ನು ಏಕೆ ಮುಂದಕ್ಕೆ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ",
    "Where complaints are coming from and where they are stuck.": "ದೂರುಗಳು ಎಲ್ಲಿಂದ ಬರುತ್ತಿವೆ ಮತ್ತು ಎಲ್ಲಿ ಸಿಲುಕಿವೆ.",
    "With": "ಇವರ ಬಳಿ",
    "Worker who accepted it": "ಅದನ್ನು ಸ್ವೀಕರಿಸಿದ ಕಾರ್ಮಿಕರು",
    "Worker who rejected it": "ಅದನ್ನು ತಿರಸ್ಕರಿಸಿದ ಕಾರ್ಮಿಕರು",
    "You see every complaint. Escalated and unassigned complaints need your attention first.": "ನೀವು ಎಲ್ಲಾ ದೂರುಗಳನ್ನು ನೋಡುತ್ತೀರಿ. ಮೇಲ್ಮಟ್ಟಕ್ಕೆ ಹೋದ ಮತ್ತು ನಿಯೋಜನೆ ಆಗದ ದೂರುಗಳ ಕಡೆ ಮೊದಲು ಗಮನ ಕೊಡಿ.",
    "Accepted on": "ಸ್ವೀಕರಿಸಿದ ದಿನಾಂಕ",
    "Already at the last level": "ಈಗಾಗಲೇ ಕೊನೆಯ ಮಟ್ಟದಲ್ಲಿದೆ",
    "Cannot reach the server": "ಸರ್ವರ್ ಅನ್ನು ತಲುಪಲು ಆಗುತ್ತಿಲ್ಲ",
    "Final reminder (80%)": "ಅಂತಿಮ ನೆನಪೋಲೆ (80%)",
    "Half of the time limit has passed. Please act on this complaint.": "ಕಾಲಮಿತಿಯ ಅರ್ಧ ಸಮಯ ಕಳೆದಿದೆ. ದಯವಿಟ್ಟು ಈ ದೂರಿನ ಮೇಲೆ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ.",
    "Home address": "ಮನೆ ವಿಳಾಸ",
    "Moved to": "ಇಲ್ಲಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ",
    "Moves up to": "ಇಲ್ಲಿಗೆ ಮೇಲ್ಮಟ್ಟಕ್ಕೆ ಹೋಗುತ್ತದೆ",
    "No notices. Reminders and late complaints appear here by themselves.": "ಯಾವ ಸೂಚನೆಗಳೂ ಇಲ್ಲ. ನೆನಪೋಲೆಗಳು ಮತ್ತು ತಡವಾದ ದೂರುಗಳು ತಾನಾಗಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
    "No reason written": "ಯಾವುದೇ ಕಾರಣ ಬರೆದಿಲ್ಲ",
    "No worker had accepted it when the time limit passed.": "ಕಾಲಮಿತಿ ಮುಗಿದಾಗ ಯಾವ ಕಾರ್ಮಿಕರೂ ಅದನ್ನು ಸ್ವೀಕರಿಸಿರಲಿಲ್ಲ.",
    "No worker has accepted it yet": "ಯಾವ ಕಾರ್ಮಿಕರೂ ಇನ್ನೂ ಸ್ವೀಕರಿಸಿಲ್ಲ",
    "Not running (waiting for the citizen)": "ನಡೆಯುತ್ತಿಲ್ಲ (ನಾಗರಿಕರಿಗಾಗಿ ಕಾಯುತ್ತಿದೆ)",
    "Noticed on": "ಸೂಚನೆ ನೀಡಿದ ದಿನಾಂಕ",
    "Open again": "ಮತ್ತೆ ತೆರೆಯಲಾಗಿದೆ",
    "Rejected by worker": "ಕಾರ್ಮಿಕರು ತಿರಸ್ಕರಿಸಿದ್ದು",
    "Rejected on": "ತಿರಸ್ಕರಿಸಿದ ದಿನಾಂಕ",
    "Reminder (50%)": "ನೆನಪೋಲೆ (50%)",
    "Still open": "ಇನ್ನೂ ತೆರೆದಿದೆ",
    "Time limit crossed": "ಕಾಲಮಿತಿ ಮೀರಿದೆ",
    "Time limit was": "ಕಾಲಮಿತಿ ಇದ್ದದ್ದು",
    "not fixed": "ಸರಿಯಾಗಿಲ್ಲ",
    "1. Accept a complaint. The citizen sees \"Allotted\" and \"Work in progress\".": "1. ದೂರನ್ನು ಸ್ವೀಕರಿಸಿ. ನಾಗರಿಕರಿಗೆ \"ನಿಯೋಜಿತ\" ಮತ್ತು \"ಕೆಲಸ ನಡೆಯುತ್ತಿದೆ\" ಎಂದು ಕಾಣಿಸುತ್ತದೆ.",
    "2. Fix the problem on the ground.": "2. ಸ್ಥಳದಲ್ಲಿ ಸಮಸ್ಯೆಯನ್ನು ಸರಿಪಡಿಸಿ.",
    "3. Press \"Mark as completed\". A code goes to the citizen's mobile; enter it to close the complaint.": "3. \"ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ\" ಒತ್ತಿ. ನಾಗರಿಕರ ಮೊಬೈಲ್‌ಗೆ ಕೋಡ್ ಹೋಗುತ್ತದೆ; ದೂರನ್ನು ಮುಚ್ಚಲು ಅದನ್ನು ನಮೂದಿಸಿ.",
    "Accept a complaint, fix the problem, and close it with the citizen's code.": "ದೂರನ್ನು ಸ್ವೀಕರಿಸಿ, ಸಮಸ್ಯೆಯನ್ನು ಸರಿಪಡಿಸಿ, ಮತ್ತು ನಾಗರಿಕರ ಕೋಡ್‌ನಿಂದ ಅದನ್ನು ಮುಚ್ಚಿ.",
    "Allotted tasks": "ನಿಯೋಜಿತ ಕಾರ್ಯಗಳು",
    "Complaints registered": "ನೋಂದಾಯಿತ ದೂರುಗಳು",
    "Lists": "ಪಟ್ಟಿಗಳು",
    "Open complaints that no worker has taken yet. Your zone comes first.": "ಯಾವ ಕಾರ್ಮಿಕರೂ ಇನ್ನೂ ತೆಗೆದುಕೊಳ್ಳದ ತೆರೆದ ದೂರುಗಳು. ನಿಮ್ಮ ವಲಯ ಮೊದಲು ಬರುತ್ತದೆ.",
    "Rejected": "ತಿರಸ್ಕೃತ",
    "Total complaints registered": "ನೋಂದಾಯಿತ ಒಟ್ಟು ದೂರುಗಳು",
    "Welcome": "ಸ್ವಾಗತ",
    "Worker dashboard": "ಕಾರ್ಮಿಕರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    "6-digit code": "6 ಅಂಕಿಯ ಕೋಡ್",
    "A code was sent to the citizen's mobile. Ask the citizen for it and enter it here.": "ಕೋಡ್ ಅನ್ನು ನಾಗರಿಕರ ಮೊಬೈಲ್‌ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ. ಅದನ್ನು ನಾಗರಿಕರಿಂದ ಕೇಳಿ ಇಲ್ಲಿ ನಮೂದಿಸಿ.",
    "A new complaint was registered.": "ಹೊಸ ದೂರು ನೋಂದಾಯಿಸಲಾಗಿದೆ.",
    "Accept": "ಸ್ವೀಕರಿಸಿ",
    "Advice and updates from the complaint agents about this complaint will appear here.": "ಈ ದೂರಿನ ಬಗ್ಗೆ ದೂರು ಏಜೆಂಟ್‌ಗಳ ಸಲಹೆ ಮತ್ತು ಮಾಹಿತಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",
    "Coming soon": "ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ",
    "Complaints you accepted. Mark each one completed with the citizen's code.": "ನೀವು ಸ್ವೀಕರಿಸಿದ ದೂರುಗಳು. ನಾಗರಿಕರ ಕೋಡ್‌ನೊಂದಿಗೆ ಪ್ರತಿಯೊಂದನ್ನು ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ.",
    "Hide complainant details": "ದೂರುದಾರರ ವಿವರಗಳನ್ನು ಮರೆಮಾಡಿ",
    "View complainant details": "ದೂರುದಾರರ ವಿವರಗಳನ್ನು ನೋಡಿ",
    "Mark as completed": "ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ",
    "New": "ಹೊಸದು",
    "No complaint has been completed by you yet.": "ನೀವು ಇನ್ನೂ ಯಾವ ದೂರನ್ನೂ ಪೂರ್ಣಗೊಳಿಸಿಲ್ಲ.",
    "No open complaints are waiting right now. New ones appear here by themselves.": "ಈಗ ಯಾವ ತೆರೆದ ದೂರುಗಳೂ ಕಾಯುತ್ತಿಲ್ಲ. ಹೊಸವು ತಾನಾಗಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
    "Open allotted tasks": "ನಿಯೋಜಿತ ಕಾರ್ಯಗಳನ್ನು ತೆರೆಯಿರಿ",
    "Reject complaint": "ದೂರನ್ನು ತಿರಸ್ಕರಿಸಿ",
    "Rejected by you": "ನೀವು ತಿರಸ್ಕರಿಸಿದ್ದು",
    "Send a new code": "ಹೊಸ ಕೋಡ್ ಕಳುಹಿಸಿ",
    "Send rejection to the officer": "ತಿರಸ್ಕಾರವನ್ನು ಅಧಿಕಾರಿಗೆ ಕಳುಹಿಸಿ",
    "The complaint stays open and goes back to the list for another worker. The officer gets your reason, your details, the citizen's details and the officer's details.": "ದೂರು ತೆರೆದಿರುತ್ತದೆ ಮತ್ತು ಇನ್ನೊಬ್ಬ ಕಾರ್ಮಿಕರಿಗಾಗಿ ಪಟ್ಟಿಗೆ ಹಿಂತಿರುಗುತ್ತದೆ. ಅಧಿಕಾರಿಗೆ ನಿಮ್ಮ ಕಾರಣ, ನಿಮ್ಮ ವಿವರಗಳು, ನಾಗರಿಕರ ವಿವರಗಳು ಮತ್ತು ಅಧಿಕಾರಿಯ ವಿವರಗಳು ಸಿಗುತ್ತವೆ.",
    "Time limit passed": "ಕಾಲಮಿತಿ ಮೀರಿದೆ",
    "Total tasks allotted to you": "ನಿಮಗೆ ನಿಯೋಜಿಸಲಾದ ಒಟ್ಟು ಕಾರ್ಯಗಳು",
    "Verify and complete": "ಪರಿಶೀಲಿಸಿ ಪೂರ್ಣಗೊಳಿಸಿ",
    "Why are you rejecting it? For example: the address is not in our area, or it is not a water problem.": "ಇದನ್ನು ಏಕೆ ತಿರಸ್ಕರಿಸುತ್ತಿದ್ದೀರಿ? ಉದಾಹರಣೆ: ವಿಳಾಸ ನಮ್ಮ ಪ್ರದೇಶದಲ್ಲಿ ಇಲ್ಲ, ಅಥವಾ ಇದು ನೀರಿನ ಸಮಸ್ಯೆ ಅಲ್ಲ.",
    "Write why you are rejecting it (at least 10 characters).": "ತಿರಸ್ಕರಿಸಲು ಕಾರಣ ಬರೆಯಿರಿ (ಕನಿಷ್ಠ 10 ಅಕ್ಷರಗಳು).",
    "You have not accepted a complaint yet. Accept one from Complaints registered.": "ನೀವು ಇನ್ನೂ ಯಾವ ದೂರನ್ನೂ ಸ್ವೀಕರಿಸಿಲ್ಲ. \"ನೋಂದಾಯಿತ ದೂರುಗಳು\" ನಿಂದ ಒಂದನ್ನು ಸ್ವೀಕರಿಸಿ.",
    "You have not rejected any complaint.": "ನೀವು ಯಾವ ದೂರನ್ನೂ ತಿರಸ್ಕರಿಸಿಲ್ಲ.",
    "Your reason": "ನಿಮ್ಮ ಕಾರಣ",
    "✓ Accepted · Work in progress": "✓ ಸ್ವೀಕರಿಸಲಾಗಿದೆ · ಕೆಲಸ ನಡೆಯುತ್ತಿದೆ",
    "All zones": "ಎಲ್ಲಾ ವಲಯಗಳು",
    "At least 10 characters": "ಕನಿಷ್ಠ 10 ಅಕ್ಷರಗಳು",
    "Confirm password": "ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ",
    "Department you work in": "ನೀವು ಕೆಲಸ ಮಾಡುವ ಇಲಾಖೆ",
    "E-mail address": "ಇಮೇಲ್ ವಿಳಾಸ",
    "Enter your details below. You can log in with your username and password once you sign up.": "ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಕೆಳಗೆ ನಮೂದಿಸಿ. ನೋಂದಣಿಯ ನಂತರ ನಿಮ್ಮ ಬಳಕೆದಾರ ಹೆಸರು ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್‌ನಿಂದ ಲಾಗಿನ್ ಆಗಬಹುದು.",
    "Enter your email address": "ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ",
    "Enter your employee ID": "ನಿಮ್ಮ ಉದ್ಯೋಗಿ ಐಡಿ ನಮೂದಿಸಿ",
    "Enter your mobile number": "ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ",
    "Enter your position / designation": "ನಿಮ್ಮ ಹುದ್ದೆ / ಪದನಾಮ ನಮೂದಿಸಿ",
    "For example: asha.depot": "ಉದಾಹರಣೆ: asha.depot",
    "Log in as an officer": "ಅಧಿಕಾರಿಯಾಗಿ ಲಾಗಿನ್ ಆಗಿ",
    "Lower-case letters, numbers, dots, dashes and underscores.": "ಸಣ್ಣ ಅಕ್ಷರಗಳು (ಇಂಗ್ಲಿಷ್), ಸಂಖ್ಯೆಗಳು, ಚುಕ್ಕೆ, ಡ್ಯಾಶ್ ಮತ್ತು ಅಂಡರ್‌ಸ್ಕೋರ್.",
    "Select a department ...": "ಇಲಾಖೆ ಆಯ್ಕೆಮಾಡಿ ...",
    "Select a level ...": "ಮಟ್ಟ ಆಯ್ಕೆಮಾಡಿ ...",
    "Type the password again": "ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತೊಮ್ಮೆ ಟೈಪ್ ಮಾಡಿ",
    "Officers see the complaints for their field, zone and level, act on them, and mark them resolved.": "ಅಧಿಕಾರಿಗಳು ತಮ್ಮ ವಿಭಾಗ, ವಲಯ ಮತ್ತು ಮಟ್ಟದ ದೂರುಗಳನ್ನು ನೋಡಿ, ಕ್ರಮ ಕೈಗೊಂಡು, ಪರಿಹಾರವಾಗಿದೆ ಎಂದು ಗುರುತಿಸುತ್ತಾರೆ.",
    "The two passwords do not match.": "ಎರಡೂ ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.",
    "Department of work": "ಕೆಲಸದ ಇಲಾಖೆ",
    "Enter your department of work": "ನಿಮ್ಮ ಕೆಲಸದ ಇಲಾಖೆ ನಮೂದಿಸಿ",
    "Workers pick up complaints, fix the problem on the ground, and close each one with the citizen's code.": "ಕಾರ್ಮಿಕರು ದೂರುಗಳನ್ನು ತೆಗೆದುಕೊಂಡು, ಸ್ಥಳದಲ್ಲಿ ಸಮಸ್ಯೆ ಸರಿಪಡಿಸಿ, ನಾಗರಿಕರ ಕೋಡ್‌ನಿಂದ ಪ್ರತಿಯೊಂದನ್ನು ಮುಚ್ಚುತ್ತಾರೆ.",
    "No zone name in your address matched. Choose your zone from the list.": "ನಿಮ್ಮ ವಿಳಾಸದಲ್ಲಿನ ಯಾವ ವಲಯದ ಹೆಸರೂ ಹೊಂದಿಕೆಯಾಗಲಿಲ್ಲ. ಪಟ್ಟಿಯಿಂದ ನಿಮ್ಮ ವಲಯ ಆಯ್ಕೆಮಾಡಿ.",
    "Zones could not be loaded. Refresh the page.": "ವಲಯಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಆಗಲಿಲ್ಲ. ಪುಟವನ್ನು ರಿಫ್ರೆಶ್ ಮಾಡಿ.",
    "Change log": "ಬದಲಾವಣೆಗಳ ದಾಖಲೆ",
    "Complaint group": "ದೂರಿನ ವರ್ಗ",
    "Complaint type": "ದೂರಿನ ಪ್ರಕಾರ",
    "Dashboard": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    "Days": "ದಿನಗಳು",
    "District Head Office": "ಜಿಲ್ಲಾ ಮುಖ್ಯ ಕಚೇರಿ",
    "Escalation: days each higher office has": "ಮೇಲ್ಮಟ್ಟಕ್ಕೆ ಕಳುಹಿಸುವಿಕೆ: ಪ್ರತಿ ಮೇಲಿನ ಕಚೇರಿಗೆ ಇರುವ ದಿನಗಳು",
    "First level: days to fix, by complaint type": "ಮೊದಲ ಮಟ್ಟ: ದೂರಿನ ಪ್ರಕಾರದ ಪ್ರಕಾರ ಸರಿಪಡಿಸಲು ದಿನಗಳು",
    "From": "ಇಂದ",
    "To": "ಗೆ",
    "Officer login": "ಅಧಿಕಾರಿ ಲಾಗಿನ್",
    "Remove all complaints, citizens and workers": "ಎಲ್ಲಾ ದೂರುಗಳು, ನಾಗರಿಕರು ಮತ್ತು ಕಾರ್ಮಿಕರನ್ನು ತೆಗೆದುಹಾಕಿ",
    "Removes every complaint, citizen and worker (and their photos and logins). Officer accounts and the time limits above stay. Use it once, right before you present, so the audience signs up and files from an empty system.": "ಪ್ರತಿ ದೂರು, ನಾಗರಿಕ ಮತ್ತು ಕಾರ್ಮಿಕರನ್ನು (ಅವರ ಫೋಟೋ ಮತ್ತು ಲಾಗಿನ್‌ಗಳೊಂದಿಗೆ) ತೆಗೆದುಹಾಕುತ್ತದೆ. ಅಧಿಕಾರಿ ಖಾತೆಗಳು ಮತ್ತು ಮೇಲಿನ ಕಾಲಮಿತಿಗಳು ಹಾಗೆಯೇ ಇರುತ್ತವೆ. ಪ್ರೇಕ್ಷಕರು ಖಾಲಿ ವ್ಯವಸ್ಥೆಯಲ್ಲಿ ನೋಂದಾಯಿಸಿ ದೂರು ನೀಡುವಂತೆ, ಪ್ರದರ್ಶನದ ಮೊದಲು ಒಮ್ಮೆ ಮಾತ್ರ ಇದನ್ನು ಬಳಸಿ.",
    "Reset every limit to the charter file": "ಪ್ರತಿ ಮಿತಿಯನ್ನು ಚಾರ್ಟರ್ ಫೈಲ್‌ಗೆ ಮರುಹೊಂದಿಸಿ",
    "Start fresh before the demo": "ಡೆಮೊ ಮೊದಲು ಹೊಸದಾಗಿ ಪ್ರಾರಂಭಿಸಿ",
    "The DC Office decides how many days each office has to act. After that, the complaint moves up to the next office and reminders go out at 50% and 80% of the time.": "ಪ್ರತಿ ಕಚೇರಿಗೆ ಕ್ರಮ ಕೈಗೊಳ್ಳಲು ಎಷ್ಟು ದಿನ ಎಂದು ಡಿಸಿ ಕಚೇರಿ ನಿರ್ಧರಿಸುತ್ತದೆ. ಆ ನಂತರ ದೂರು ಮುಂದಿನ ಕಚೇರಿಗೆ ಹೋಗುತ್ತದೆ ಮತ್ತು ಸಮಯದ 50% ಮತ್ತು 80% ರಲ್ಲಿ ನೆನಪೋಲೆಗಳು ಹೋಗುತ್ತವೆ.",
    "What": "ಏನು",
    "When": "ಯಾವಾಗ",
    "Who": "ಯಾರು",
    "Save": "ಉಳಿಸಿ",
    "Civic and general complaints": "ನಾಗರಿಕ ಮತ್ತು ಸಾಮಾನ್ಯ ದೂರುಗಳು",
    "Health complaints": "ಆರೋಗ್ಯ ದೂರುಗಳು",
    "Police complaints": "ಪೊಲೀಸ್ ದೂರುಗಳು",
    "Log in as an officer to continue.": "ಮುಂದುವರಿಯಲು ಅಧಿಕಾರಿಯಾಗಿ ಲಾಗಿನ್ ಆಗಿ.",
    "Request failed.": "ವಿನಂತಿ ವಿಫಲವಾಯಿತು.",
    "Every limit is back to the charter file.": "ಪ್ರತಿ ಮಿತಿ ಚಾರ್ಟರ್ ಫೈಲ್‌ಗೆ ಮರಳಿದೆ.",
    "No changes yet. The charter file's numbers are in use.": "ಇನ್ನೂ ಬದಲಾವಣೆಗಳಿಲ್ಲ. ಚಾರ್ಟರ್ ಫೈಲ್‌ನ ಸಂಖ್ಯೆಗಳು ಬಳಕೆಯಲ್ಲಿವೆ.",
    "All fields": "ಎಲ್ಲಾ ವಿಭಾಗಗಳು",
    "First level (section or station)": "ಮೊದಲ ಮಟ್ಟ (ವಿಭಾಗ ಅಥವಾ ಠಾಣೆ)",
    "New complaints. A complaint already filed keeps the time limit it was given.": "ಹೊಸ ದೂರುಗಳಿಗೆ. ಈಗಾಗಲೇ ಸಲ್ಲಿಸಿದ ದೂರು ತನಗೆ ನೀಡಿದ ಕಾಲಮಿತಿಯನ್ನೇ ಉಳಿಸಿಕೊಳ್ಳುತ್ತದೆ.",
    "Reset every time limit to the charter file?": "ಪ್ರತಿ ಕಾಲಮಿತಿಯನ್ನು ಚಾರ್ಟರ್ ಫೈಲ್‌ಗೆ ಮರುಹೊಂದಿಸಬೇಕೇ?",
    "This removes ALL complaints, citizens and workers. Type RESET to confirm.": "ಇದು ಎಲ್ಲಾ ದೂರುಗಳು, ನಾಗರಿಕರು ಮತ್ತು ಕಾರ್ಮಿಕರನ್ನು ತೆಗೆದುಹಾಕುತ್ತದೆ. ದೃಢೀಕರಿಸಲು RESET ಎಂದು ಟೈಪ್ ಮಾಡಿ.",
  };

  const MONTHS_KN = { jan: "ಜನವರಿ", feb: "ಫೆಬ್ರವರಿ", mar: "ಮಾರ್ಚ್", apr: "ಏಪ್ರಿಲ್", may: "ಮೇ", jun: "ಜೂನ್",
    jul: "ಜುಲೈ", aug: "ಆಗಸ್ಟ್", sep: "ಸೆಪ್ಟೆಂಬರ್", oct: "ಅಕ್ಟೋಬರ್", nov: "ನವೆಂಬರ್", dec: "ಡಿಸೆಂಬರ್" };

  // Text with numbers or names in it: [pattern, function that builds the Kannada].
  const PATTERNS = [
    [/^(\d+) of (\d+) photos added$/, (m) => `${m[2]} ರಲ್ಲಿ ${m[1]} ಫೋಟೋ ಸೇರಿಸಲಾಗಿದೆ`],
    [/^(\d+) of (\d+) photos added \(optional\)$/, (m) => `${m[2]} ರಲ್ಲಿ ${m[1]} ಫೋಟೋ ಸೇರಿಸಲಾಗಿದೆ (ಐಚ್ಛಿಕ)`],
    [/^(\d+) of (\d+) files added$/, (m) => `${m[2]} ರಲ್ಲಿ ${m[1]} ಫೈಲ್ ಸೇರಿಸಲಾಗಿದೆ`],
    [/^Time limit: (.+)$/, (m) => `ಕಾಲಮಿತಿ: ${m[1]}`],
    [/^Counting down to (.+)$/, (m) => `ಕೊನೆಯ ಸಮಯ: ${m[1]}`],
    [/^Hello, (.+)$/, (m) => `ನಮಸ್ಕಾರ, ${translate(m[1])}`],
    [/^Welcome, (.+)$/, (m) => `ಸ್ವಾಗತ, ${translate(m[1])}`],
    [/^Today: (.+)$/, (m) => `ಇಂದು: ${m[1]}`],
    [/^Photo (\d+)$/, (m) => `ಫೋಟೋ ${m[1]}`],
    [/^(\d+) of (\d+) files added \(optional\)$/, (m) => `${m[2]} ರಲ್ಲಿ ${m[1]} ಫೈಲ್ ಸೇರಿಸಲಾಗಿದೆ (ಐಚ್ಛಿಕ)`],
    [/^(.+) \((.+)\)$/, (m) => {
      const a = KN[m[1]], b = KN[m[2]];   // "Complaint type (Department)" in the lists of complaints
      return a && b ? `${a} (${b})` : null;
    }],
    [/^Within (\d+) days$/, (m) => `${m[1]} ದಿನಗಳ ಒಳಗೆ`],
    [/^Time limit: (.+)$/, (m) => `ಸಮಯ ಮಿತಿ: ${m[1]}`],
    // Officer, worker and DC Office screens: lines with numbers or names in them
    [/^(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}), (\d{1,2}:\d{2}) ?(am|pm)$/i, (m) =>
      `${m[1]} ${MONTHS_KN[m[2].toLowerCase()]} ${m[3]}, ${m[4]} ${m[5].toLowerCase() === "am" ? "ಪೂರ್ವಾಹ್ನ" : "ಅಪರಾಹ್ನ"}`],
    [/^(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})$/i, (m) => `${m[1]} ${MONTHS_KN[m[2].toLowerCase()]} ${m[3]}`],
    [/^Ward (\d+)$/, (m) => `ವಾರ್ಡ್ ${m[1]}`],
    [/^(.+) taluk \(town and village areas\)$/, (m) => `${translate(m[1])} ತಾಲೂಕು (ಪಟ್ಟಣ ಮತ್ತು ಹಳ್ಳಿ ಪ್ರದೇಶಗಳು)`],
    [/^Live · updated (.+)$/, (m) => `ಲೈವ್ · ನವೀಕರಿಸಿದ್ದು ${m[1]}`],
    [/^([\d.]+) days$/, (m) => `${m[1]} ದಿನಗಳು`],
    [/^(\d+) pending, (\d+) overdue$/, (m) => `${m[1]} ಬಾಕಿ, ${m[2]} ಗಡುವು ಮೀರಿದೆ`],
    [/^(.+) · (.+)\. Your login ends at midnight \(India time\)\.$/, (m) =>
      `${translate(m[1])} · ${translate(m[2])}. ನಿಮ್ಮ ಲಾಗಿನ್ ಮಧ್ಯರಾತ್ರಿ (ಭಾರತೀಯ ಸಮಯ) ಕೊನೆಗೊಳ್ಳುತ್ತದೆ.`],
    [/^Act now\. If this is not resolved by the time limit it moves up(?: to (.+))?\.$/, (m) =>
      `ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ. ಕಾಲಮಿತಿಯೊಳಗೆ ಪರಿಹಾರವಾಗದಿದ್ದರೆ ಅದು ಮೇಲ್ಮಟ್ಟಕ್ಕೆ ಹೋಗುತ್ತದೆ${m[1] ? ` (${translate(m[1])})` : ""}.`],
    [/^Complaints written in Kannada: (\d+)\. In English: (\d+)\. Escalations so far: (\d+)\. Citizens who said "not fixed": (\d+)\. Days to resolve run from registration to the day the complaint was closed\.$/, (m) =>
      `ಕನ್ನಡದಲ್ಲಿ ಬರೆದ ದೂರುಗಳು: ${m[1]}. ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ: ${m[2]}. ಇದುವರೆಗಿನ ಮೇಲ್ಮಟ್ಟದ ಕಳುಹಿಸುವಿಕೆಗಳು: ${m[3]}. "ಸರಿಯಾಗಿಲ್ಲ" ಎಂದ ನಾಗರಿಕರು: ${m[4]}. ಪರಿಹಾರದ ದಿನಗಳನ್ನು ನೋಂದಣಿಯಿಂದ ದೂರು ಮುಚ್ಚಿದ ದಿನದವರೆಗೆ ಲೆಕ್ಕ ಹಾಕಲಾಗುತ್ತದೆ.`],
    [/^Checked\. (\d+) complaint\(s\) moved up past their time limit\. (\d+) reminder\(s\) sent\.$/, (m) =>
      `ಪರಿಶೀಲಿಸಲಾಗಿದೆ. ಕಾಲಮಿತಿ ಮೀರಿದ ${m[1]} ದೂರು(ಗಳು) ಮೇಲ್ಮಟ್ಟಕ್ಕೆ ಹೋದವು. ${m[2]} ನೆನಪೋಲೆ(ಗಳು) ಕಳುಹಿಸಲಾಗಿದೆ.`],
    [/^New notice: (.+) passed the time limit\.$/, (m) => `ಹೊಸ ಸೂಚನೆ: ${m[1]} ಕಾಲಮಿತಿ ಮೀರಿದೆ.`],
    [/^New reminder: (.+) is close to its time limit\.$/, (m) => `ಹೊಸ ನೆನಪೋಲೆ: ${m[1]} ಕಾಲಮಿತಿಗೆ ಹತ್ತಿರವಾಗಿದೆ.`],
    [/^(.+) · to (.+) -$/, (m) => `${translate(m[1])} · ${translate(m[2])} ಇವರಿಗೆ -`],
    [/^(Document|Photo) (\d+) \((.+)\)$/, (m) => `${m[1] === "Photo" ? "ಫೋಟೋ" : "ದಾಖಲೆ"} ${m[2]} (${m[3]})`],
    [/^(.+) zone$/, (m) => `${translate(m[1])} ವಲಯ`],
    [/^(.+) is completed\. The citizen now sees a green Resolved\.$/, (m) => `${m[1]} ಪೂರ್ಣಗೊಂಡಿದೆ. ನಾಗರಿಕರಿಗೆ ಈಗ ಹಸಿರು "ಪರಿಹಾರವಾಗಿದೆ" ಕಾಣಿಸುತ್ತದೆ.`],
    [/^(.+) is now in your allotted tasks\. The citizen sees "Allotted" and "Work in progress"\.$/, (m) =>
      `${m[1]} ಈಗ ನಿಮ್ಮ ನಿಯೋಜಿತ ಕಾರ್ಯಗಳಲ್ಲಿ ಇದೆ. ನಾಗರಿಕರಿಗೆ "ನಿಯೋಜಿತ" ಮತ್ತು "ಕೆಲಸ ನಡೆಯುತ್ತಿದೆ" ಎಂದು ಕಾಣಿಸುತ್ತದೆ.`],
    [/^(.+) is rejected\. The officer has been told, and the complaint is open for another worker\.$/, (m) =>
      `${m[1]} ತಿರಸ್ಕರಿಸಲಾಗಿದೆ. ಅಧಿಕಾರಿಗೆ ತಿಳಿಸಲಾಗಿದೆ, ಮತ್ತು ದೂರು ಇನ್ನೊಬ್ಬ ಕಾರ್ಮಿಕರಿಗೆ ತೆರೆದಿದೆ.`],
    [/^(.+) · (.+), (.+)\. Accept a complaint, fix the problem, and close it with the citizen's code\.$/, (m) =>
      `${translate(m[1])} · ${translate(m[2])}, ${translate(m[3])}. ದೂರನ್ನು ಸ್ವೀಕರಿಸಿ, ಸಮಸ್ಯೆಯನ್ನು ಸರಿಪಡಿಸಿ, ಮತ್ತು ನಾಗರಿಕರ ಕೋಡ್‌ನಿಂದ ಅದನ್ನು ಮುಚ್ಚಿ.`],
    [/^A code was sent to the citizen's mobile (.+)\. Ask the citizen for it and enter it here\. It lasts (\d+) minutes\.$/, (m) =>
      `ಕೋಡ್ ಅನ್ನು ನಾಗರಿಕರ ಮೊಬೈಲ್ ${m[1]} ಗೆ ಕಳುಹಿಸಲಾಗಿದೆ. ಅದನ್ನು ನಾಗರಿಕರಿಂದ ಕೇಳಿ ಇಲ್ಲಿ ನಮೂದಿಸಿ. ಇದು ${m[2]} ನಿಮಿಷ ಇರುತ್ತದೆ.`],
    [/^Code for (.+)$/, (m) => `${m[1]} ಗಾಗಿ ಕೋಡ್`],
    [/^Completed on (.+)\.$/, (m) => `ಪೂರ್ಣಗೊಂಡ ದಿನಾಂಕ ${m[1]}.`],
    [/^Demo only: no SMS is set up, so the code is shown here: (.+)$/, (m) => `ಡೆಮೊ ಮಾತ್ರ: ಎಸ್‌ಎಂಎಸ್ ಸಿದ್ಧವಿಲ್ಲ, ಆದ್ದರಿಂದ ಕೋಡ್ ಇಲ್ಲಿ ತೋರಿಸಲಾಗಿದೆ: ${m[1]}`],
    [/^Saved: (.+) is now (\d+) days\. It applies to new complaints\.$/, (m) => `ಉಳಿಸಲಾಗಿದೆ: ${translate(m[1])} ಈಗ ${m[2]} ದಿನಗಳು. ಇದು ಹೊಸ ದೂರುಗಳಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ.`],
    [/^Changed\. Charter file: (.+)$/, (m) => `ಬದಲಾಯಿಸಲಾಗಿದೆ. ಚಾರ್ಟರ್ ಫೈಲ್: ${m[1]}`],
    [/^Charter file: (.+)$/, (m) => `ಚಾರ್ಟರ್ ಫೈಲ್: ${m[1]}`],
    [/^Days for (.+)$/, (m) => `${translate(m[1])} ಗಾಗಿ ದಿನಗಳು`],
    [/^Done\. Removed (\d+) complaints, (\d+) citizens and (\d+) workers\.$/, (m) => `ಮುಗಿದಿದೆ. ${m[1]} ದೂರುಗಳು, ${m[2]} ನಾಗರಿಕರು ಮತ್ತು ${m[3]} ಕಾರ್ಮಿಕರನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ.`],
    [/^(.+) - Raichur Grievance Tracker$/, (m) => `${translate(m[1])} - ರಾಯಚೂರು ಕುಂದುಕೊರತೆ ಟ್ರ್ಯಾಕರ್`],
  ];

  let lang = "en";
  const originals = new WeakMap();   // text node -> the English it had
  const written = new WeakMap();     // text node -> the Kannada this script wrote
  const attrOriginals = new WeakMap();   // element -> { attribute: English }
  const ATTRS = ["placeholder", "title", "aria-label"];
  const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "OPTION_VALUE"]);

  function translate(text) {
    const key = text.trim();
    if (!key) return text;
    let out = KN[key];
    if (out === undefined) {
      for (const [pattern, build] of PATTERNS) {
        const m = key.match(pattern);
        if (m) { out = build(m); if (out) break; out = undefined; }
      }
    }
    if (out === undefined) {
      // "Roads and streetlights: Sub-division officer", "Manvi zone, Ward 38": translate only when EVERY part is known,
      // so a citizen's own sentence is never half-translated.
      for (const sep of [", ", ": "]) {
        if (!key.includes(sep)) continue;
        const parts = key.split(sep);
        const done = parts.map((part) => translate(part));
        if (done.every((part, index) => part !== parts[index])) { out = done.join(sep); break; }
      }
    }
    if (out === undefined) return text;
    const lead = text.match(/^\s*/)[0];
    const trail = text.match(/\s*$/)[0];
    return lead + out + trail;
  }

  function skipped(node) {
    for (let p = node.parentNode; p; p = p.parentNode) {
      if (p.nodeType === 1 && (SKIP.has(p.tagName) || p.hasAttribute("data-no-i18n"))) return true;
    }
    return false;
  }

  function doText(node) {
    if (skipped(node)) return;
    if (lang === "kn") {
      // Our own change: translate the saved English again, because names from the charter may have arrived since.
      const mine = written.get(node) === node.nodeValue;
      const english = mine ? originals.get(node) : node.nodeValue;
      const kn = translate(english);
      if (mine && kn === node.nodeValue) return;
      if (kn !== english) {
        originals.set(node, english);
        written.set(node, kn);
        node.nodeValue = kn;
      }
    } else if (originals.has(node) && written.get(node) === node.nodeValue) {
      node.nodeValue = originals.get(node);
      originals.delete(node);
      written.delete(node);
    }
  }

  function doAttrs(element) {
    if (!element.getAttribute) return;
    for (const name of ATTRS) {
      const value = element.getAttribute(name);
      if (value === null) continue;
      let saved = attrOriginals.get(element);
      if (lang === "kn") {
        const mine = !!(saved && saved[name] && saved[name].kn === value);
        const english = mine ? saved[name].en : value;
        const kn = translate(english);
        if (mine && kn === value) continue;
        if (kn !== english) {
          saved = saved || {};
          saved[name] = { en: english, kn: kn };
          attrOriginals.set(element, saved);
          element.setAttribute(name, kn);
        }
      } else if (saved && saved[name] && saved[name].kn === value) {
        element.setAttribute(name, saved[name].en);
        delete saved[name];
      }
    }
  }

  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1 || root.tagName === "SCRIPT" || root.tagName === "STYLE") return;
    doAttrs(root);   // a text box's placeholder is translated too, though what is typed in it never is
    if (SKIP.has(root.tagName)) return;
    for (const child of root.childNodes) walk(child);
  }

  function doTitle() {
    const title = document.querySelector("title");
    if (!title || !title.firstChild) return;
    doText(title.firstChild);
  }

  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "characterData") doText(record.target);
      else if (record.type === "attributes") doAttrs(record.target);
      else record.addedNodes.forEach(walk);
    }
  });

  function apply(next) {
    lang = next === "kn" ? "kn" : "en";
    document.documentElement.lang = lang;
    walk(document.body);
    doTitle();
    const select = document.getElementById("lang");
    if (select && select.value !== lang) select.value = lang;
    try { localStorage.setItem(KEY, lang); } catch (err) { /* not saved; English next time */ }
    window.dispatchEvent(new CustomEvent("portal-lang", { detail: lang }));
  }

  // Pages other than the first screen have no language box; add one next to the account menu.
  function ensureSelect() {
    if (document.getElementById("lang")) return;
    const holder = document.querySelector(".top-right") || document.querySelector(".topbar .container");
    if (!holder) return;
    const label = document.createElement("label");
    label.className = "lang";
    label.setAttribute("data-no-i18n", "");
    label.innerHTML = '<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#globe"/></svg>' +
      '<select id="lang" aria-label="Language"><option value="en">English</option><option value="kn">ಕನ್ನಡ</option></select>';
    holder.insertBefore(label, holder.firstChild);
  }

  // Office and complaint-type names come from the district's charter, with their Kannada.
  function loadNames() {
    if (!window.fetch) return;
    fetch("/api/config", { credentials: "same-origin" })
      .then((response) => (response.ok ? response.json() : null))
      .then((config) => {
        if (!config || !config.kannada_names) return;
        for (const key of Object.keys(config.kannada_names)) if (!(key in KN)) KN[key] = config.kannada_names[key];
        if (lang === "kn") walk(document.body);
      })
      .catch(() => { /* the pages still work in English */ });
  }

  function start() {
    ensureSelect();
    loadNames();
    const select = document.getElementById("lang");
    if (select) select.addEventListener("change", (event) => apply(event.target.value));
    let saved = "en";
    try { saved = localStorage.getItem(KEY) || "en"; } catch (err) { saved = "en"; }
    if (new URLSearchParams(window.location.search).get("lang") === "kn") saved = "kn";
    apply(saved);
    observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS,
    });
  }

  window.PortalI18n = {
    get lang() { return lang; },
    set: apply,
    t: (text) => (lang === "kn" ? translate(text) : text),
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
