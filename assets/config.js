/* ==========================================================
   WEDDING SETTINGS - the only file you normally need to edit.
   ========================================================== */
window.WEDDING = {
  // Wedding date & time (Philippine time, +08:00)
  dateISO: "2027-01-16T15:00:00+08:00",
  endISO: "2027-01-16T21:00:00+08:00",   // used for "Add to calendar"

  venue: "Westwood Farm",
  venueArea: "Care, Tarlac City",
  // Tip: open the venue in Google Maps, tap Share, and paste that link here.
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Westwood+Farm+Events+and+Accommodation+Care+Tarlac+City",

  // Last day to reply (shown on the page)
  rsvpBy: "January 5, 2027",

  // Paste your Google Apps Script "Web app" URL here (it ends in /exec).
  // While this is empty, the form runs in PREVIEW mode and saves nothing.
  rsvpScriptUrl: "https://script.google.com/macros/s/AKfycbwWK_3Gz87wv2ildi6HzfPN1ByDgBPFzmmkmQy5SksT5FBsGMsZFyl32mCVElM3YZPx/exec",

  // Background music: put your minus-one MP3 in assets/media/ and write its file name here,
  // e.g. "music.mp3". It starts when the guest taps "Open invitation"; leave "" for no music.
  musicFile: "music.mp3",

  // Optional: your Messenger link, e.g. "https://m.me/your.username"
  messengerUrl: ""
};
