// Every project on the site lives here. To add one, copy an entry,
// put its images in public/images, and the home page and project page follow.

export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  when: string;
  summary: string;
  tools: string[];
  links?: { label: string; href: string }[];
  cover: Shot;
  shots: Shot[];
  sections: {
    heading: string;
    body?: string;
    points?: string[];
    stages?: { name: string; text: string; values: string }[];
  }[];
};

export const projects: Project[] = [
  {
    slug: "audio-processor",
    title: "Analog audio processor",
    when: "Spring 2026",
    summary:
      "A five-stage op-amp circuit that strips the vocals out of a song, shapes the bass and treble, and shows the level on four LEDs. Simulated, breadboarded, then soldered.",
    tools: ["Op amps", "Multisim", "Oscilloscope", "Soldering"],
    cover: {
      src: "/images/audio-scope.jpg",
      width: 1451,
      height: 512,
      alt: "Multisim schematic of the mixer stage beside a four-channel oscilloscope trace",
      caption:
        "The mixer in subtract mode, simulated in Multisim. Anything identical in both channels, such as a centered vocal, cancels.",
    },
    shots: [
      {
        src: "/images/audio-pcb.jpg",
        width: 1350,
        height: 807,
        alt: "Finished green circuit board with audio jacks, three blue knobs and lit LEDs",
        caption: "The finished board, running from two 9V batteries.",
      },
      {
        src: "/images/audio-breadboard.jpg",
        width: 665,
        height: 807,
        alt: "The full circuit wired on a breadboard with two LEDs lit",
        caption: "The breadboard prototype, where I tracked down and replaced the faulty op amps.",
      },
      {
        src: "/images/audio-treble.jpg",
        width: 943,
        height: 392,
        alt: "Multisim tone control schematic beside an oscilloscope trace where the blue output is larger than the green input",
        caption: "The tone control with the treble turned up, in simulation. Green is the input and blue is the boosted output.",
      },
    ],
    sections: [
      {
        heading: "What it does",
        body: "Audio from a phone or laptop comes in through a 3.5 mm jack at about 0.5 to 1 V, passes through the circuit, and leaves through headphones or a speaker. It all runs from two 9V batteries. I’d been curious about how an EQ works, and this was an interesting way to find out.",
      },
      {
        heading: "The five stages",
        stages: [
          {
            name: "Mixer",
            text: "One op amp does two jobs, chosen by a switch. It adds the left and right channels, or takes the difference between them to remove whatever they share.",
            values: "Four equal 7.5 kΩ resistors, so neither channel is weighted more than the other",
          },
          {
            name: "Tone control",
            text: "A Baxandall circuit with separate bass and treble knobs. Resistors and capacitors in the feedback path make the gain depend on frequency, so each knob boosts or cuts its own end of the range.",
            values: "About 0.1x to 10x. With 100 kΩ knobs that called for 11.1 kΩ resistors, and I simulated it with 12 kΩ",
          },
          {
            name: "Volume",
            text: "A potentiometer wired as a voltage divider, so the output slides smoothly from silent to full.",
            values: "100 kΩ, 0 to 100%",
          },
          {
            name: "Level meter",
            text: "Four op amps compare the signal to four fixed voltages from a resistor ladder. As the music gets louder, the LEDs light in order.",
            values: "Designed to switch at 0.25, 0.5, 1 and 1.5 V, with about 10 mA through each LED",
          },
          {
            name: "Output buffer",
            text: "An inverting op amp with a gain below one brings the signal back down to a safe level for headphones.",
            values: "Designed for a gain of one fifth",
          },
        ],
      },
      {
        heading: "How I built it",
        body: "I worked out the component values by hand, then simulated every stage in Multisim before wiring anything. On the breadboard, some of the op amps turned out to be faulty, so I probed pin voltages with a multimeter and oscilloscope until I found the bad ones and replaced them. Then I soldered the circuit onto the course’s circuit board and tested it from input to output.",
      },
      {
        heading: "Context",
        body: "A solo project for Circuits and Devices at Penn State, finished in May 2026.",
      },
    ],
  },
  {
    slug: "mips-processor",
    title: "Pipelined MIPS processor",
    when: "Spring 2026",
    summary:
      "A five-stage CPU written in Verilog, with a forwarding unit that hands results straight to the ALU so dependent instructions don't have to wait.",
    tools: ["Verilog", "Vivado", "RTL simulation"],
    cover: {
      src: "/images/mips-rtl.jpg",
      width: 1451,
      height: 265,
      alt: "RTL schematic of the processor, divided into fetch, decode, execute, memory and write back",
      caption: "The RTL schematic from Vivado, colored by pipeline stage.",
    },
    shots: [
      {
        src: "/images/mips-waveform.jpg",
        width: 1451,
        height: 391,
        alt: "Vivado waveform showing the forwarded value b00000bb replacing the stale value 20000022",
        caption:
          "The Vivado waveform behind the pipeline demo above. The highlighted cycle is the forward from write back.",
      },
    ],
    sections: [
      {
        heading: "What it does",
        body: "The processor splits each instruction into fetch, decode, execute, memory and write back, so up to five instructions are in progress at once. It runs loads, stores, and the register instructions add, sub, and, or and xor.",
      },
      {
        heading: "The hard part",
        body: "When one instruction needs a result the previous one hasn't stored yet, the register file still holds the old value. I built a forwarding unit that spots this and routes the new value from the memory or write back stage directly to the ALU.",
      },
      {
        heading: "How I checked it",
        body: "I ran a sequence of instructions that all depend on each other and traced it cycle by cycle in Vivado, confirming each forward and each final register value. It has been verified in simulation, not yet on an FPGA.",
      },
      {
        heading: "Why there’s no code here",
        body: "I can’t share the Verilog for academic integrity reasons, because it was coursework. The schematic, waveform and demo on this page show how it works.",
      },
      {
        heading: "Context",
        body: "Built for Computer Organization and Design at Penn State.",
      },
    ],
  },
  {
    slug: "stits",
    title: "stits",
    when: "July 2026 to now",
    summary:
      "A calendar and to-do app that has been my daily planner since July 2026. Type “lab report due Friday” and it lands on the right day.",
    tools: ["Next.js", "TypeScript", "PostgreSQL", "Claude API", "Vercel"],
    links: [
      { label: "Open stits.app", href: "https://stits.app" },
      { label: "Code on GitHub", href: "https://github.com/rcallyn/stits" },
    ],
    cover: {
      src: "/images/stits-dashboard.jpg",
      width: 1800,
      height: 1016,
      alt: "stits dashboard with a week calendar beside a to-do list",
      caption: "The dashboard, shown with sample data.",
    },
    shots: [],
    sections: [
      {
        heading: "Why I made it",
        body: "My classes, to-dos and house responsibilities were spread across too many apps. I wanted one place shaped around how I work, so I made it. Other people can request an account, and there's a demo that needs no sign-up.",
      },
      {
        heading: "What it does",
        points: [
          "Turns plain English into dated tasks and events, using the Claude API",
          "Lets you drag a to-do onto the calendar to schedule it, by mouse, touch or keyboard",
          "Pulls assignments from Canvas every day",
          "Sends a 7am push notification with the day's plan",
          "Installs like an app on a phone or laptop",
        ],
      },
      {
        heading: "Keeping it safe",
        body: "It holds personal data on the public internet, so every request is checked and limited to its own user's data. Passwords are hashed, login attempts are rate limited, two-factor login is available, and changing a password signs out every other device.",
      },
      {
        heading: "My part",
        body: "I designed the product, made the architecture and security decisions, and tested every change by using it daily. Claude, an AI coding assistant, wrote the code from my direction. The project has 341 automated tests that run on every push.",
      },
    ],
  },
  {
    slug: "hormes",
    title: "Hormes",
    when: "October 2026 to now",
    summary:
      "A voice-first study assistant that reads your course files and tells you which slide an answer came from. Started at a Penn State hackathon; I built the Windows version.",
    tools: ["C#/.NET", "TypeScript", "Whisper", "Claude Code"],
    links: [{ label: "Code on GitHub", href: "https://github.com/rcallyn/Hormes" }],
    cover: {
      src: "/images/hormes-quiz.jpg",
      width: 1223,
      height: 807,
      alt: "Hormes chat window showing a multiple choice quiz with typeset math",
      caption: "A quiz written from course material, with sample data.",
    },
    shots: [
      {
        src: "/images/hormes-notch.jpg",
        width: 1432,
        height: 786,
        alt: "A worked Bayes' rule solution in handwriting-style text, citing lecture 3, page 6",
        caption: "Worked solutions appear in a panel at the top of the screen and cite the lecture page.",
      },
    ],
    sections: [
      {
        heading: "What it does",
        points: [
          "Answers questions from your slides, homework and notes, and cites the file and page",
          "Builds quizzes, study guides and practice exams from your own course material",
          "Transcribes lectures on your own PC with Whisper",
          "Reminds you about classes, homework and exams",
          "Shares a calendar and to-do list with stits",
        ],
      },
      {
        heading: "Keeping it in check",
        body: "Hormes can act in other apps, so every action passes through one policy that decides whether to run it, ask first or refuse. Sensitive actions need Windows Hello. A spoken yes isn't enough.",
      },
      {
        heading: "My part",
        body: "I co-built the original Mac app with a teammate at the c0mpiled-15 hackathon, then took it to Windows on my own. I set the architecture, safety rules and product direction, and used Claude Code to implement, test and review the code.",
      },
      {
        heading: "What’s next",
        body: "I plan to run Hormes on a local language model. That should make replies faster, cost less, and keep the work on your own computer.",
      },
    ],
  },
  {
    slug: "dj-booth",
    title: "LED DJ booth",
    when: "Fall 2025",
    summary:
      "A backlit booth I modeled in SolidWorks and built alone for about $700 in materials. It went from idea to final coat of paint in two months, alongside a full course load, and has been used every week since.",
    tools: ["SolidWorks", "Woodworking", "LED lighting"],
    cover: {
      src: "/images/booth-front.jpg",
      width: 1078,
      height: 807,
      alt: "Black DJ booth with a blue backlit geometric front panel and Penn State logos on the sides",
      caption: "The finished booth in the chapter house.",
    },
    shots: [
      {
        src: "/images/booth-cad.jpg",
        width: 1280,
        height: 640,
        alt: "SolidWorks model of the booth sitting in the corner of the room",
        caption: "The early SolidWorks model, used to set the size, panel angles and fit in the corner.",
      },
      {
        src: "/images/booth-side.jpg",
        width: 604,
        height: 807,
        alt: "Side view of the booth with angled panel and lettering",
        caption: "The angled side panel, painted and lettered.",
      },
    ],
    sections: [
      {
        heading: "What I made",
        body: "My fraternity's old DJ booth was outdated, so I designed and built a new one. The frame is 2x4 and 4x4 lumber covered in quarter-inch plywood. I drew the front pattern myself and cut it by hand with a jigsaw.",
      },
      {
        heading: "The lighting",
        body: "Remote-controlled LED strips and a reflective panel sit behind the cutouts, with a plexiglass sheet over the front to protect them.",
      },
      {
        heading: "The hard part",
        body: "Tolerances and material defects. Lumber and plywood aren’t perfectly straight or uniform, and every piece still had to fit.",
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
