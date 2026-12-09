/*
 * Everything you'd normally want to change lives in this file.
 * Replace the placeholder text, save, and refresh the page.
 */
const SITE = {
  // Shown in the window title bar and the browser tab.
  title: "Your Name - Portfolio",

  profile: {
    name: "Your Name",
    tagline: "Your tagline goes here",
    // Put an image in the assets folder and point to it, e.g. "assets/me.png".
    picture: "assets/avatar.svg",
    bio: "A short description about yourself. Say who you are, what you make, and what you're into right now.",
    // The "stat board". Add, remove or reorder rows freely.
    stats: [
      { label: "Age", value: "00" },
      { label: "Occupation", value: "Your job" },
      { label: "Location", value: "Somewhere" },
      { label: "Pronouns", value: "-/-" },
      { label: "Languages", value: "Language, Language" },
      { label: "Status", value: "Open to work" },
    ],
  },

  /*
   * Portfolio cards. Copy a { ... } block to add another one.
   *
   *   media: can be
   *     - an image   "assets/shot.png" or "https://.../shot.jpg"
   *     - a video    "assets/clip.mp4" or "https://.../clip.webm"
   *     - YouTube    "https://www.youtube.com/watch?v=VIDEO_ID"
   *     - empty ""   shows a placeholder
   *   type:  optional "image" | "video" | "youtube", for links without
   *          a file extension. Otherwise it is detected from the link.
   *   link:  optional "view more" address.
   */
  portfolio: [
    {
      title: "Project One",
      description: "A short description of this project: what it is, your role, and the tools you used.",
      media: "",
      tags: ["Tag", "Tag"],
      link: "",
    },
    {
      title: "Project Two",
      description: "A short description of this project: what it is, your role, and the tools you used.",
      media: "",
      tags: ["Tag"],
      link: "",
    },
    {
      title: "Project Three",
      description: "A short description of this project: what it is, your role, and the tools you used.",
      media: "",
      tags: ["Tag", "Tag"],
      link: "",
    },
  ],

  contact: {
    intro: "Reach me through any of these, or send a message with the form.",
    // Leave url empty for plain text.
    methods: [
      { label: "Email", value: "you@example.com", url: "mailto:you@example.com" },
      { label: "Discord", value: "your_username", url: "" },
      { label: "GitHub", value: "github.com/your-username", url: "https://github.com/your-username" },
      { label: "Twitter / X", value: "@your_handle", url: "https://x.com/your_handle" },
    ],

    /*
     * Messages from the form are posted to this Discord webhook.
     * Anyone who can see the site can read this URL and post to the channel.
     * If it gets abused, delete the webhook in Discord and paste a new one here.
     */
    webhookUrl: "https://discord.com/api/webhooks/1462343186755227693/G75XlPJPgUTVBTlCcqVrY-aObEyPHknOW7QoSSScDZ0-yH44HjhPldPseigOauTUSXpd",
    cooldownSeconds: 30,
  },
};
