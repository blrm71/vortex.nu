// The Vortex feature roadmap, version 0.2, proposed 6 October 2026.
// Transcribed from the planning document so the site renders it as structured content.

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; columns: string[]; rows: string[][]; badges?: boolean }
  | { type: 'callout'; title: string; text: string }
  | { type: 'note'; text: string }
  | { type: 'refs' }

export interface Chapter {
  id: string
  number: string
  title: string
  lede: string
  blocks: Block[]
}

export const roadmapMeta = {
  version: '0.2',
  status: 'Proposed',
  date: 'October 6, 2026',
  intro:
    'A focused plan for a premium media app with the character of a 1980s AV system and the usability of a modern native app.',
}

export interface Stage {
  number: string
  name: string
  outcome: string
  gate: string
}

export const stages: Stage[] = [
  {
    number: '0',
    name: 'Foundation',
    outcome: 'Plex and IPTV behave predictably across the existing Apple apps.',
    gate: 'The reference test matrix passes, critical defects are closed, and playback metrics have a measured baseline.',
  },
  {
    number: '1',
    name: 'Vortex Deck',
    outcome: 'The player provides precise control and explains its actual capabilities.',
    gate: 'Core controls persist sensibly and pass real-device, route, and accessibility checks.',
  },
  {
    number: '2',
    name: 'Multiview',
    outcome: 'Two IPTV streams feel simple and dependable.',
    gate: 'Focus, audio, tile recovery, and connection budgeting hold up on supported devices.',
  },
  {
    number: '3',
    name: 'Vortex Lounge',
    outcome: 'One polished retro room makes Vision Pro feel special.',
    gate: 'Viewing remains comfortable, legible, and easy to operate while seated.',
  },
  {
    number: '4',
    name: 'Vortex VCR',
    outcome: 'Recordings are dependable and failures are visible.',
    gate: 'The optional recorder survives restart, interruption, quota, and scheduling tests.',
  },
  {
    number: '5',
    name: 'Expansion',
    outcome: 'Add another source or one non-Apple client with a clear purpose.',
    gate: 'Core contracts are stable and the next target has an owned test device and a supportable playback path.',
  },
]

export const productRules = [
  {
    title: 'Playback quality wins',
    text: 'Fast, predictable control and honest status matter more than feature count.',
  },
  {
    title: 'Theme belongs around the content',
    text: 'The visual system may feel vintage; navigation, accessibility, and the default picture should feel current.',
  },
  {
    title: 'Complexity stays optional',
    text: 'Direct Plex and IPTV playback must remain useful without a recorder, special room, or central Vortex server.',
  },
]

export const architecture = {
  columns: ['Layer', 'Settled responsibility'],
  rows: [
    [
      'AVKit',
      'Native playback and presentation across the Apple apps, with AVPlayer sessions underneath. Build platform controls and spatial experiences through this chosen integration.',
    ],
    [
      'AetherPlayer',
      'Lightweight on-device remuxing when suitable: change media packaging without re-encoding the original video, then feed the compatible result into native playback.',
    ],
    [
      'Plex Media Server',
      'Handle heavier conversion/transcoding for Plex-supplied content when required by client compatibility or quality needs. Keep this work on the server instead of adding heavy client conversion. [13]',
    ],
  ],
}

export const overview: Block[] = [
  { type: 'h3', text: 'Recommended direction' },
  {
    type: 'p',
    text: 'Make Plex and IPTV exceptionally dependable, then make playback the reason people choose Vortex. Build the richer player, a carefully bounded Multiview experience, and one memorable Vision Pro room. Investigate recording architecture early so Vortex VCR can become a reliable product when its host and scheduling model are ready.',
  },
  {
    type: 'p',
    text: 'The current Swift apps for iOS, iPadOS, visionOS, tvOS, and macOS already provide refined Plex libraries, an IPTV guide, and playback. Treat new sources and devices as deliberate expansion of this working foundation.',
  },
  { type: 'h3', text: 'Established playback architecture' },
  { type: 'table', ...architecture },
  {
    type: 'p',
    text: 'The renderer and remuxing direction are settled. VCR capture, scheduling, and storage remain a separate architecture decision; the player choice does not provide unattended recording.',
  },
  {
    type: 'callout',
    title: 'Planning rule',
    text: 'The existing app is the starting point. Feature lists below are an audit of current behavior and a guide to filling gaps, not an assumption that these capabilities are missing. Release phases express priority and readiness rather than invented dates.',
  },
  {
    type: 'note',
    text: 'Scope note: this plan incorporates the owner’s confirmed playback architecture and app baseline. No repository or integration code was inspected. Proposed names are working creative directions.',
  },
]

export const chapters: Chapter[] = [
  {
    id: 'sequence',
    number: '01',
    title: 'Sequence the work by readiness',
    lede: 'Deep support for the two sources you use most should lead the roadmap.',
    blocks: [
      {
        type: 'table',
        columns: ['Stage', 'Product outcome', 'Advance when…'],
        rows: stages.map((s) => [`${s.number} · ${s.name}`, s.outcome, s.gate]),
      },
      { type: 'h3', text: 'Parallel work without losing focus' },
      {
        type: 'p',
        text: 'Run a short VCR feasibility track during foundation work. Establish where recording can run, how streams can be captured, and how clients will discover and control the host. Do not defer those answers until the visible recording UI is due.',
      },
      {
        type: 'p',
        text: 'Stages 2–5 are not a mandatory dependency chain. Once the core is ready, choose Lounge or VCR first by user value and implementation readiness; neither depends on the other. A new source can proceed when its own foundation gates pass. Avoid starting several new sources and platforms simultaneously.',
      },
      { type: 'h3', text: 'Three product rules' },
      { type: 'ul', items: productRules.map((r) => `${r.title}: ${r.text}`) },
    ],
  },
  {
    id: 'harden',
    number: '02',
    title: 'Harden the sources you already use',
    lede: 'Stage 0 · Audit, fix, measure, and establish release gates.',
    blocks: [
      {
        type: 'table',
        columns: ['Area', 'Audit and finish'],
        rows: [
          [
            'Source connection',
            'Account and server selection, reconnect, expired credentials, unreachable hosts, source status, and understandable retry paths. Avoid forcing a full setup flow after a recoverable failure.',
          ],
          [
            'Plex continuity',
            'Resume, pause/exit updates, watched state, episode order, and play-next. Route changes preserve progress and intended tracks, stop superseded Plex transcode/local remux sessions, and reconcile with another client.',
          ],
          [
            'Households',
            'Keep profile selection, libraries, watch history, recommendations, and restrictions isolated. Define which settings follow a person and which stay on a device.',
          ],
          [
            'One useful Home',
            'Bring Continue Watching, Plex libraries, and favorite live channels into a coherent starting point. Use consistent controls and visible source identity. Search Plex titles and IPTV channels/programs as distinct result types, with source badges and a source filter. Elaborate matching and deduplication can wait.',
          ],
          [
            'Live TV guide',
            'Channel-to-EPG mapping, timezone and daylight-saving behavior, stale-guide refresh, favorites, channel ordering, and hiding duplicates or unwanted channels.',
          ],
          [
            'Stream budget',
            'Count known playback, Multiview, recording, and preloading against configured or provider-reported limits. Other apps/devices may consume the same allowance; explain conflicts and handle provider rejection.',
          ],
        ],
      },
      { type: 'h3', text: 'Build a small, representative device matrix' },
      {
        type: 'p',
        text: 'Choose repeatable phone, TV, Mac, and Vision Pro tests. Cover local/remote Plex, IPTV channels, constrained networks, quality changes, and real output routes. Exercise compatible direct playback, local remux, and Plex server conversion; measure server capacity as well as client behavior.',
      },
      {
        type: 'p',
        text: 'Measure playback start time, seek response, channel-change time, stalls, failed starts, and crashes. Record median and slower-case results per device and route. Set numerical targets after the baseline exists; a single universal performance promise would hide meaningful differences.',
      },
      { type: 'h3', text: 'Make route selection explicit' },
      {
        type: 'p',
        text: 'Prefer compatible direct playback, use AetherPlayer remuxing when suitable, and request Plex server conversion for Plex content when needed. Preserve Plex-reported Direct Stream as server repackaging, distinct from local remux. Show the chosen route and reason. [13]',
      },
      {
        type: 'p',
        text: 'Plex transcoding is not a general fallback for arbitrary IPTV. Unsupported IPTV needs an explicitly supported handling path or a future optional service; never silently assume Plex can process it.',
      },
      { type: 'h3', text: 'Definition of done' },
      {
        type: 'ul',
        items: [
          'No repeatable critical defect remains in the reference flows, including account isolation, playback, and watch-state integrity.',
          'Long sessions, repeated pause/resume, rapid channel changes, background/foreground transitions, and network loss have explicit pass criteria and observed results.',
          'Users can understand what failed and recover without restarting the app wherever recovery is possible.',
        ],
      },
      {
        type: 'p',
        text: 'For Plex work, use the official API documentation as an integration reference and verify behavior against the server versions you intend to support. Public documentation helps define the contract; it does not eliminate real-client testing. [10]',
      },
    ],
  },
  {
    id: 'deck',
    number: '03',
    title: 'Make Vortex Deck the flagship',
    lede: 'Stage 1 · A player that earns its place through control, clarity, and consistency.',
    blocks: [
      {
        type: 'p',
        text: 'Vortex Deck is the branded AVKit playback experience. Keep Play, Pause, Subtitles, and Audio immediately recognizable. Bound the first release around track selection, validated sync controls, dependable seeking, and essential platform interactions. Audit existing behavior and the exact Plex controls missed before adding scope.',
      },
      {
        type: 'table',
        badges: true,
        columns: ['Priority', 'Feature group', 'Intended behavior'],
        rows: [
          [
            'Core',
            'Timing and tracks',
            'Validate independent positive/negative audio and subtitle offsets within the AVKit/AetherPlayer path before promising them. Audit track/language selection and forced subtitles; explain offset direction and reset.',
          ],
          [
            'Core',
            'Navigation',
            'Configurable skip intervals; chapters and thumbnail scrubbing when the source provides them; clear elapsed/remaining time; reliable seek feedback.',
          ],
          [
            'Next',
            'Queue control',
            'Play next, view/reorder queue, repeat, and shuffle where meaningful. Define whether actions affect the current session, an episode run, or a saved list.',
          ],
          [
            'High',
            'Automation controls',
            'User-controlled autoplay and intro/credit skipping where metadata, entitlements, and integration permit. Keep manual control available. Check Plex’s documented intro-skipping requirements. [11]',
          ],
          [
            'High',
            'Picture and route',
            'Correct aspect ratio by default; explicit fit/zoom options; quality and route information. Validate PiP, AirPlay, subtitles, and HDR/audio routing in the chosen native integration.',
          ],
          [
            'High',
            'Signal Info',
            'Show Direct Play, On-device Remux, or Plex Transcode and the reason. Preserve Plex Direct Stream as a separate server-packaging route. Include bitrate, buffer, drops, and actual output when observable.',
          ],
        ],
      },
      { type: 'h3', text: 'Persist settings deliberately' },
      {
        type: 'p',
        text: 'Language preferences can follow the user. A subtitle offset may belong to one file or release; a show-level preference should be an explicit option. Output-route delay can belong to the device and route. Avoid applying a one-time correction globally and creating a new sync problem elsewhere.',
      },
      { type: 'h3', text: 'Validate the chosen architecture' },
      {
        type: 'p',
        text: 'Track formats, HDR/Dolby Vision, audio, subtitle timing/rendering, PiP, and AirPlay by device and route. AVKit is the selected presentation layer; remaining work is implementing and verifying these features with direct, remuxed, or Plex-converted media. Do not promise arbitrary format or sync workarounds.',
      },
      {
        type: 'p',
        text: 'Audit tvOS remote actions, keyboard shortcuts, headphone changes, interruption handling, VoiceOver, and large text. High-priority and next-step controls can ship incrementally after the bounded core; they are not an endless release blocker. Later candidates include downloads with progress reconciliation and instant replay with temporary captions when supported.',
      },
      {
        type: 'callout',
        title: 'Plex comparison discipline',
        text: 'Ask which exact controls the user misses and test those behaviors. Avoid a broad “Plex removed playlists/shuffle” claim: the official 2026 release thread still documents shuffle-related behavior. Vortex can compete on explicit, verifiable control. [9]',
      },
    ],
  },
  {
    id: 'multiview',
    number: '04',
    title: 'Keep Multiview understandable',
    lede: 'Stage 2 · Two dependable streams before four.',
    blocks: [
      {
        type: 'p',
        text: 'Start with IPTV, two AVPlayer sessions, and one unmistakable audio focus. Establish one-session behavior, then test two concurrent sessions. Enable four only for tested device, format, network, and provider combinations. Measure local remux costs now and Plex server load when mixed-source layouts arrive.',
      },
      {
        type: 'table',
        columns: ['Interaction', 'First-release behavior'],
        rows: [
          [
            'Add and replace',
            'Choose a channel from the guide or favorites. Check known streams against configured/provider-reported limits; other apps may also consume the allowance.',
          ],
          [
            'Focus and sound',
            'Exactly one focused tile supplies audio by default. Its border and an accessible label make the active source clear.',
          ],
          [
            'Arrange and inspect',
            'Swap positions, enlarge the focused tile, return to the layout, and save a small number of useful presets.',
          ],
          ['Recover', 'A failed tile has its own status and retry action. It should not restart or silence healthy tiles.'],
          [
            'Adapt',
            'Limit simultaneous streams according to tested decoding, network, thermal, and provider constraints. Explain why an additional tile cannot start.',
          ],
        ],
      },
      { type: 'h3', text: 'A preset is more than geometry' },
      {
        type: 'p',
        text: 'Store the chosen channels, their positions, the preferred focus, and an optional name such as Game Day. If a channel is unavailable later, retain the layout and offer a replacement. Do not silently substitute a different channel or start extra streams to restore a preset.',
      },
      { type: 'h3', text: 'Define watch state before mixing sources' },
      {
        type: 'p',
        text: 'Mixed Plex/IPTV layouts can follow after the IPTV version is stable. Decide whether an unfocused Plex tile advances progress or marks an episode watched. A reasonable first policy is to update watched state only for the deliberately active Plex view, with behavior clearly documented and tested.',
      },
      { type: 'h3', text: 'Device scope and release gate' },
      {
        type: 'p',
        text: 'Use the native AVKit Multiview integration path on visionOS. Apple documents support for up to five simultaneous videos; Vortex’s first release remains two, with four conditional on measured behavior. The API ceiling does not guarantee every stream format or device configuration. [4]',
      },
      {
        type: 'p',
        text: 'Ship once focus changes, audio switching, tile replacement, full-screen transitions, disconnect/retry, and sustained playback pass on the supported matrix. The gate also includes contention with recordings and any preloading. A provider account with one connection should receive an understandable limit instead of a broken layout.',
      },
    ],
  },
  {
    id: 'lounge',
    number: '05',
    title: 'Build one excellent Vortex Lounge',
    lede: 'Stage 3 · The Den: a premium 1980s listening and viewing room for Vision Pro.',
    blocks: [
      {
        type: 'p',
        text: 'Make the first spatial experience feel like stepping into a thoughtfully assembled home AV system: warm wood, silver components, a restrained purple system glow, and a comfortable viewing position. “The Den” can name the first environment inside Vortex Lounge without adding another top-level product brand.',
      },
      { type: 'h3', text: 'Keep the movie easy to watch' },
      {
        type: 'p',
        text: 'Offer a small, optional CRT television for atmosphere and a clean, full-size movie screen for real viewing. Preserve the correct aspect ratio and crisp media by default. Let lights dim around playback, with immediate access to brightness, screen placement, scale, and exit controls.',
      },
      {
        type: 'p',
        text: 'Use scanlines, tape noise, color bleed, and VHS-style effects only as deliberate cosmetic options. They should never be necessary to enjoy the room, and an effect should not accidentally imply that the player is changing the source or degrading the actual stream.',
      },
      {
        type: 'table',
        columns: ['Include in the first room', 'Reserve for later'],
        rows: [
          [
            'A polished seated viewing position and comfortable screen placement.',
            'Additional rooms, eras, outdoor environments, and downloadable room packs.',
          ],
          [
            'A simple remote/control surface with readable transport and source controls.',
            'Physical tape insertion, complex object grabbing, component wiring, or mandatory gestures.',
          ],
          [
            'Optional cassette-style library presentation that still opens normal content details.',
            'A full simulation of shelves, cases, labels, physics, and collectible objects.',
          ],
          [
            'A quick transition between the room and familiar playback UI.',
            'A separate navigation system users must relearn to watch the same movie.',
          ],
        ],
      },
      { type: 'h3', text: 'Design comfort as a product requirement' },
      {
        type: 'p',
        text: 'Build Lounge on the established native AVKit presentation path and Apple’s custom-environment guidance. Validate transitions with direct, remuxed, and Plex-converted playback. Test reach, readable controls, contrast, reduced motion, and seated use; major actions should not require precise spatial manipulation. [5]',
      },
      { type: 'h3', text: 'Definition of done' },
      {
        type: 'p',
        text: 'A user can enter the room, choose media, adjust the screen, change tracks, pause, and leave without help. The room should remain usable through source errors and playback interruptions. Validate a long viewing session, not only a short visual demo.',
      },
      {
        type: 'p',
        text: 'A later Control Room environment could reuse Multiview’s layouts, focus model, and recovery behavior. Build that after the underlying multi-stream experience works; the room should present a proven capability rather than introduce a second implementation.',
      },
    ],
  },
  {
    id: 'vcr',
    number: '06',
    title: 'Design Vortex VCR around a real host',
    lede: 'Stage 4 · Resolve architecture early; make reliability the reason to ship.',
    blocks: [
      {
        type: 'p',
        text: 'Vortex VCR is a strong thematic fit for durable recording. Introduce it as “VCR — DVR & Recordings” so the purpose is obvious, then use ordinary Record, Schedule, Recordings, and Delete actions. “Tapes” can be an optional visual presentation, not a requirement for understanding the feature.',
      },
      {
        type: 'table',
        columns: ['Capability', 'What it means', 'Dependency'],
        rows: [
          [
            'Timeshift',
            'Pause or rewind the current live session using a temporary buffer.',
            'A supported playback/buffer path and an explicit retention window.',
          ],
          [
            'Provider catch-up',
            'Open a past program that the IPTV provider makes available.',
            'Provider-specific availability and integration support; not a recording made by Vortex.',
          ],
          [
            'Durable DVR',
            'Capture a stream into a recording that remains available later.',
            'An awake, reachable host with stream access, storage, permissions, and a dependable job lifecycle.',
          ],
        ],
      },
      { type: 'h3', text: 'Recommended first architecture' },
      {
        type: 'p',
        text: 'AVKit settles playback and presentation, not unattended capture. Keep VCR’s recorder, scheduler, job recovery, and durable storage separate from AVPlayer sessions.',
      },
      {
        type: 'p',
        text: 'Choose one first host: an optional Mac recorder is the recommendation if an always-on Mac is available. Keep a versioned service boundary for future Linux or selected NAS hosts, but an API alone does not make the recorder implementation portable. Validate each runtime, storage model, and deployment path before promising support.',
      },
      {
        type: 'p',
        text: 'The existing clients continue to play Plex and IPTV directly. They connect to the recorder only to inspect its status, schedule jobs, manage storage, or play recordings. Define a versioned API with jobs, recordings, hosts, capabilities, connection budgets, errors, and progress events.',
      },
      { type: 'h3', text: 'Why the host decision comes first' },
      {
        type: 'p',
        text: 'Apple background execution is task-specific and system-managed. Continued-processing APIs support certain user-initiated work; they do not establish a general promise that a suspended mobile app will wake at an arbitrary time and record a long program. A dependable DVR should therefore use an explicitly available host. [1][2]',
      },
      {
        type: 'p',
        text: 'Apple documents large tvOS files as purgeable cache. Use Apple TV to control VCR and play recordings while the durable archive lives on the recorder or its managed storage. [3]',
      },
      { type: 'h3', text: 'Early feasibility deliverable' },
      {
        type: 'p',
        text: 'Before a full recording UI, capture a representative IPTV stream, retain and play the result, restart the recorder, and reconnect a client. Verify recording format, stream stability, authentication renewal, filesystem permissions, and provider concurrency. Produce a short decision record identifying the first supported host and the conditions under which recording can succeed.',
      },
    ],
  },
  {
    id: 'increments',
    number: '07',
    title: 'Ship recording in dependable increments',
    lede: 'VCR release steps · Make every job’s state visible.',
    blocks: [
      {
        type: 'table',
        columns: ['Increment', 'Scope', 'Definition of done'],
        rows: [
          [
            'A · Manual record',
            'Start recording now; choose duration; stop; show progress; play the saved result.',
            'Recording survives client disconnect. Restart, network, and storage failures preserve useful partial files and report explicit outcomes.',
          ],
          [
            'B · Scheduled programs',
            'Record from the EPG with padding, upcoming jobs, cancellation, quotas, and conflicts. Include partial/missed states and restart recovery.',
            'Guide/timezone changes and provider limits behave predictably. Host-offline, full-disk, restart, and interruption tests pass before release.',
          ],
          [
            'C · Series and retention',
            'Add series rules, protected recordings, retention automation, and refined retry policies on the reliable job lifecycle.',
            'Duplicate episodes, overlapping rules, quota pressure, and automatic cleanup are understandable and preserve protected recordings.',
          ],
          [
            'D · Wider access',
            'Multiple clients, remote control, shared recording state, and selected portable hosts.',
            'Client reconciliation, host discovery/authentication, access controls, and concurrent edits behave consistently.',
          ],
        ],
      },
      { type: 'h3', text: 'Use explicit states' },
      {
        type: 'p',
        text: 'Failure handling and recovery are baseline requirements for A and B, not features deferred until series recording. No scheduled release should ship without the interruption, restart, host-offline, and full-disk cases passing.',
      },
      {
        type: 'p',
        text: 'Model Scheduled, Recording, Completed, Partial, Failed, Missed, and Canceled as distinct outcomes. A recording that contains twenty useful minutes is different from a file that never started. Show the host, scheduled time, actual captured duration, and a plain-language reason when a job is incomplete.',
      },
      { type: 'h3', text: 'Budget connections before starting' },
      {
        type: 'p',
        text: 'A scheduled recording should compete in a visible way with live viewing and Multiview. Let the user choose an understandable policy, such as prioritizing scheduled recordings or asking before stopping an active view. Do not silently terminate playback or over-subscribe a known provider limit.',
      },
      { type: 'h3', text: 'Recovery and storage rules' },
      {
        type: 'p',
        text: 'Keep partial files when they are playable. Reconcile jobs and files after a recorder restart. Decide how retention handles protected recordings, quota pressure, temporary capture files, and metadata that no longer matches a refreshed guide. Display host-offline status before a schedule appears safely committed.',
      },
      {
        type: 'p',
        text: 'Test host power loss or sleep, disk exhaustion, permissions changes, expired credentials, stream disconnects, daylight-saving transitions, guide shifts, duplicate episodes, and overlapping padded schedules. Define exactly which interrupted jobs resume and which become partial or missed.',
      },
      {
        type: 'callout',
        title: 'Promise only what the system can deliver',
        text: 'A recorder cannot recover a program it never captured unless a supported provider catch-up path can supply it. “Scheduled” should never imply a guarantee while the host is unavailable. The interface must expose the difference.',
      },
      {
        type: 'p',
        text: 'Finish manual capture and scheduling before series automation. A reliable single recording is a better foundation for VCR than an elaborate series manager built over uncertain capture and recovery behavior.',
      },
    ],
  },
  {
    id: 'expand',
    number: '08',
    title: 'Expand without resetting the product',
    lede: 'Stage 5 · One new source or one non-Apple client per expansion cycle.',
    blocks: [
      { type: 'h3', text: 'Share the right things now' },
      {
        type: 'p',
        text: 'Define normalized source and media models, stable content identity, playback commands, capability reporting, and watch-state behavior. Keep provider-specific details behind adapters and retain the original source identifier. Give the optional recorder a versioned API. This creates useful portability without requiring a full backend rewrite.',
      },
      {
        type: 'p',
        text: 'AVKit presentation remains in the Apple clients. Share appropriate source, business, and recorder contracts; each future non-Apple client needs its own player and presentation layer. Swift tooling can help selected portable logic, but SwiftUI is not a universal interface and API reuse does not eliminate platform work. [6]',
      },
      {
        type: 'table',
        columns: ['Candidate', 'Why it belongs on the list', 'Decision before committing'],
        rows: [
          [
            'Android TV / Google TV',
            'First non-Apple candidate for the same living-room use case. Google TV apps build on the Android TV platform. [7]',
            'Confirm an owned test device, remote-focused UX, player route, codec needs, and distribution path.',
          ],
          [
            'Web',
            'A practical alternative when broad access matters more than a dedicated television experience.',
            'Validate actual browser playback, source connectivity/authentication, supported formats, and whether a relay would be needed.',
          ],
          [
            'Fire TV',
            'Potential reach through a dedicated evaluation after the Android plan is clear.',
            'Separate Fire OS and Vega OS targets; the official device matrix lists both, so one Android build is not a universal Fire TV plan. [8]',
          ],
          [
            'Additional desktop/mobile',
            'Consider only after a specific user or personal use case justifies it.',
            'Identify what the existing Apple apps and browser option cannot serve before taking on another native client.',
          ],
        ],
      },
      { type: 'h3', text: 'Add sources through a reusable contract' },
      {
        type: 'p',
        text: 'Prioritize Jellyfin or Emby when you can actively use and test the chosen source. The first adapter should prove browse, search, metadata, resume, watched state, tracks, and playback resolution. Expose source capabilities instead of rendering unsupported controls as if every service were interchangeable.',
      },
      {
        type: 'p',
        text: 'Keep SMB and other file-based sources as a separate scope decision. File access, metadata discovery, library identity, and cross-device history can add responsibilities that a server-backed integration already supplies. Do not accidentally commit to building a complete metadata server.',
      },
      { type: 'h3', text: 'Expansion gate' },
      {
        type: 'p',
        text: 'Select one target based on hardware and actual demand, build a narrow end-to-end playback slice, and estimate the continuing support burden. Expand the feature surface only after login/source access, browsing, playback, progress, and recovery meet the same behavioral expectations as the Apple apps.',
      },
      {
        type: 'p',
        text: 'Google Cast is an optional earlier experiment for reaching compatible receivers from the existing iOS app. Prove receiver access to the source, authentication, and supported formats; casting does not automatically provide the same features as a native Vortex client. [12]',
      },
    ],
  },
  {
    id: 'branding',
    number: '09',
    title: 'Use branding where it adds meaning',
    lede: 'A premium 1980s AV system: restrained, readable, and coherent.',
    blocks: [
      {
        type: 'p',
        text: 'Keep only three major feature subbrands: Vortex Deck, Vortex VCR, and Vortex Lounge. They map to memorable product experiences. Let ordinary navigation stay familiar so users do not have to translate a theme before watching something.',
      },
      {
        type: 'table',
        columns: ['Feature or surface', 'Recommended name', 'How to use it'],
        rows: [
          ['Player', 'Vortex Deck', 'Feature identity and player settings. Keep transport controls literal.'],
          [
            'Recording',
            'Vortex VCR',
            'First use: “VCR — DVR & Recordings.” Use Record, Schedule, and Recordings for actions.',
          ],
          ['Vision Pro environment', 'Vortex Lounge', 'The spatial experience. Name the first room The Den.'],
          ['Multiple streams', 'Multiview', 'Use the familiar feature name; no extra subbrand is needed.'],
          ['Source setup', 'Sources', 'Use Sources in navigation. Inputs can be a themed detail heading or helper label.'],
          ['Live listings', 'Live Guide', 'Readable and direct. Use Now/Next where space is limited.'],
          ['Saved setups', 'Presets', 'Good for Multiview layouts and other deliberately saved configurations.'],
          [
            'Playback diagnostics',
            'Signal Info',
            'Theme-compatible name for source, quality, route, and observed playback details.',
          ],
          [
            'Core navigation',
            'Library, Movies, TV Shows, Continue Watching, Downloads',
            'Keep familiar labels. Avoid inventing a different retro term for every screen.',
          ],
        ],
      },
      { type: 'h3', text: 'Tagline direction' },
      {
        type: 'p',
        text: 'Recommended: “Your media. One system.” It supports the system-like identity without tying the promise to a specific server, device, or future feature. Alternative: “All your media. Tuned to you.” Campaign line: “Classic feel. Complete control.”',
      },
      { type: 'h3', text: 'Visual language' },
      {
        type: 'p',
        text: 'Let the chrome-inspired wordmark be a small signature, with navy surfaces, smooth purple emphasis, and restrained grid details. Use red for recording with REC text or another status cue so color alone never carries meaning. Favor readable native typography for browsing and controls.',
      },
      {
        type: 'p',
        text: 'Reserve decorative display lettering, equipment labels, and cassette motifs for headings, empty states, or optional presentations. Avoid delayed boot sequences, forced tape animations, tiny simulated LEDs, default scanlines, and controls that imitate old hardware at the expense of touch or remote usability.',
      },
    ],
  },
  {
    id: 'milestones',
    number: '10',
    title: 'The next six milestones',
    lede: 'Use these as concrete work packages; revise estimates after the first audit.',
    blocks: [
      {
        type: 'table',
        columns: ['Milestone', 'Definition of done', 'Dependencies'],
        rows: [
          [
            '1 · Baseline and behavior audit',
            'Inventory marks capabilities as present, incomplete, missing, or unsupported. The AVKit/AetherPlayer architecture is fixed; select direct/remux/server-conversion tests and record critical defects and baseline measurements.',
            'Current builds; representative Plex media and IPTV channels; available hardware.',
          ],
          [
            '2 · Harden Plex and IPTV',
            'Auth, watch state, guide/timezones, favorites, and connection limits pass. Direct/remux/Plex-conversion routes preserve progress and clean up sessions. Local/remote quality and server-capacity tests establish targets.',
            'Milestone 1. This is the primary product track.',
          ],
          [
            '3 · Prove recording feasibility',
            'A candidate host captures and plays a sample, exposes job status to a client, and survives a restart. The team documents storage, connection, background, and format limits plus the first host/API boundary.',
            'A suitable always-on machine and test stream. Run alongside milestone 2.',
          ],
          [
            '4 · Ship the core Deck controls',
            'Validate timing controls within AVKit/AetherPlayer, then finish supported track, seek, persistence, and input behavior. PiP/AirPlay, subtitle/HDR routes, and Signal Info pass their device matrix; defer longer-tail controls.',
            'Baseline audit and stabilized playback contract; exact missing Plex controls clarified.',
          ],
          [
            '5 · Release two-stream Multiview',
            'Two concurrent AVPlayer sessions support focused audio, swap/enlarge, presets, per-tile recovery, and budget checks. Sustained tests include remux costs; use native AVKit Multiview on visionOS.',
            'Stable core player; capability reporting; provider-budget model.',
          ],
          [
            '6 · Finish one signature experience',
            'Choose The Den or VCR by user value and readiness. The Den passes a comfortable long-session viewing test. VCR progresses through manual recording and scheduling only when its host and recovery behavior are ready.',
            'Lounge needs core Deck integration. VCR needs milestone 3 and its own recovery gates. Neither requires the other.',
          ],
        ],
      },
      { type: 'h3', text: 'Review at each milestone boundary' },
      {
        type: 'p',
        text: 'Ask what became more dependable, which failure modes remain, and whether the next feature uses the same contracts or adds a parallel implementation. Update the capability matrix and known limitations alongside the product. Ship ready, self-contained improvements rather than waiting for every later track.',
      },
      {
        type: 'p',
        text: 'After milestone 6, select the next source or non-Apple client from actual use and available hardware. A short technical slice should validate the next platform before a complete port is scheduled.',
      },
    ],
  },
  {
    id: 'backlog',
    number: '11',
    title: 'Keep a deliberate later backlog',
    lede: 'Interesting ideas should earn a place through reuse and a clear user benefit.',
    blocks: [
      {
        type: 'table',
        columns: ['Candidate', 'A useful first version', 'What must be settled'],
        rows: [
          [
            'Channel Surf',
            'A lightweight live-TV overlay for favorites, last channel, and now/next information, with fast switching.',
            'Channel-change behavior and stream cleanup must already be reliable.',
          ],
          [
            'Personal Channels / Stations',
            'Build a local playback queue from Plex shows, playlists, or collections for a “turn it on and watch” experience.',
            'Define episode order, repeats, watched-state updates, and session progress. A local queue needs no broadcast server; a shared clock can come later.',
          ],
          [
            'Watch from Library',
            'Offer a matching Plex version from a guide program’s detail screen when metadata identifies it confidently.',
            'Require reliable matching and a visible source badge; do not guess from a title alone.',
          ],
          [
            'Companion Remote',
            'Use iPhone or iPad for TV playback controls, queue management, and easier text entry.',
            'Pairing, target-device visibility, session authority, and reconnect behavior.',
          ],
          [
            'Instant replay with captions',
            'Jump back by a configured interval and enable captions briefly, restoring the previous state afterward.',
            'Validate AVKit subtitle controls, forced-subtitle rules, and interruption behavior with the chosen media route.',
          ],
          [
            'Downloads',
            'Start with a narrow supported source/format path, clear storage controls, and progress reconciliation after reconnect.',
            'Source permissions/capabilities, local playback formats, expiration rules, and cross-device history conflicts.',
          ],
        ],
      },
      { type: 'h3', text: 'Explicit deferrals' },
      {
        type: 'p',
        text: 'Defer multiple room packs, watch parties/SharePlay, universal codec promises, several new sources at once, several new platforms at once, all-format offline playback, and a homegrown metadata-server replacement. These can be valuable later, but each introduces a substantial independent system or support surface.',
      },
      { type: 'h3', text: 'Two decisions that would sharpen the next pass' },
      {
        type: 'ul',
        items: [
          'Which exact player controls or behaviors did Plex remove or change that you want Vortex to preserve? A concrete list should drive the first Deck audit.',
          'What could run continuously for VCR: an always-on Mac, Linux machine, NAS, or another server? Include the hardware you already own and where it sits on the network.',
        ],
      },
      {
        type: 'p',
        text: 'Optional platform question: which non-Apple device would you personally use first? Android TV/Google TV is the initial candidate; the answer could make web access or another target more valuable.',
      },
      {
        type: 'callout',
        title: 'The product to aim for',
        text: 'Vortex feels like a complete AV system because sources, playback, live TV, and recording behave coherently. The retro presentation gives that reliability a recognizable identity.',
      },
    ],
  },
  {
    id: 'references',
    number: '12',
    title: 'Primary references and planning notes',
    lede: 'Sources support platform and integration facts; priorities and names are product recommendations.',
    blocks: [
      {
        type: 'p',
        text: 'Reference date: October 6, 2026. Links below are primary documentation or official product discussions. Recheck relevant platform behavior during implementation. Vortex’s established AVKit/AetherPlayer/Plex architecture and current capabilities come from the owner; no source-code audit was performed.',
      },
      { type: 'refs' },
    ],
  },
]

export interface Reference {
  number: number
  title: string
  url: string
  note: string
  extraUrl?: string
}

export const references: Reference[] = [
  {
    number: 1,
    title: 'Apple — Choosing background strategies for your app',
    url: 'https://developer.apple.com/documentation/BackgroundTasks/choosing-background-strategies-for-your-app',
    note: 'Background execution is task-specific and system-managed.',
  },
  {
    number: 2,
    title: 'Apple — BGContinuedProcessingTask',
    url: 'https://developer.apple.com/documentation/backgroundtasks/bgcontinuedprocessingtask',
    note: 'Continued work has its own lifecycle and does not substitute for a general scheduled recorder host.',
  },
  {
    number: 3,
    title: 'Apple WWDC23 — tvOS session, storage guidance',
    url: 'https://developer.apple.com/videos/play/wwdc2023/10256/',
    note: 'Relevant to local storage and durable media decisions on Apple TV.',
  },
  {
    number: 4,
    title: 'Apple WWDC24 — Explore multiview video playback in visionOS',
    url: 'https://developer.apple.com/videos/play/wwdc2024/10116/',
    note: 'Native AVKit Multiview API and its documented video count.',
  },
  {
    number: 5,
    title: 'Apple WWDC24 — Enhance the immersion of media viewing in custom environments',
    url: 'https://developer.apple.com/videos/play/wwdc2024/10115/',
    note: 'Spatial video presentation and immersive playback design guidance.',
  },
  {
    number: 6,
    title: 'Swift.org — Swift 6.3 released',
    url: 'https://www.swift.org/blog/swift-6.3-released/',
    note: 'Cross-platform language/tooling context; not a promise of a universal SwiftUI port.',
  },
  {
    number: 7,
    title: 'Android Developers — Google TV',
    url: 'https://developer.android.com/training/tv/get-started/google-tv',
    note: 'Relationship between Google TV and Android TV application development.',
  },
  {
    number: 8,
    title: 'Amazon Developer — Fire OS overview and device versions',
    url: 'https://developer.amazon.com/docs/fire-tv/fire-os-overview.html',
    note: 'Device matrix distinguishes Fire OS and Vega OS targets.',
  },
  {
    number: 9,
    title: 'Plex — Official mobile and TV app release notes',
    url: 'https://forums.plex.tv/t/plex-for-mobile-tvs-android-mobile-ios-android-tv-tvos-fire-tv/909610/45',
    note: 'Current release behavior should be checked before making feature-removal comparisons.',
  },
  {
    number: 10,
    title: 'Plex — Public API docs for PMS',
    url: 'https://forums.plex.tv/t/public-api-docs-for-pms-are-here/930957',
    note: 'Official announcement and entry point for Plex Media Server API documentation.',
  },
  {
    number: 11,
    title: 'Plex Support — Skip content',
    url: 'https://support.plex.tv/articles/skip-content/',
    note: 'Source and account conditions for supported intro-skipping behavior.',
  },
  {
    number: 12,
    title: 'Google Cast — iOS sender integration and supported media',
    url: 'https://developers.google.com/cast/docs/ios_sender/integrate',
    note: 'Receiver reachability and media compatibility require validation.',
    extraUrl: 'https://developers.google.com/cast/docs/media',
  },
  {
    number: 13,
    title: 'Plex Support — Direct Play and Direct Stream',
    url: 'https://support.plex.tv/articles/200250387-streaming-media-direct-play-and-direct-stream/',
    note: 'Distinguishes compatible direct playback, server repackaging, and conversion of incompatible tracks.',
  },
]
