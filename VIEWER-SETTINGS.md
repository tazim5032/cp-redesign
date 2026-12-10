# Viewer experience: settings map

Source of truth for the reworked **Viewer experience** tab in `index.html`. One row per setting, in the order shown in the product. Nested settings (↳) sit under their parent and are disabled while the parent is off.

Tags: **Advanced** = hidden until "Show advanced" is on (a modified advanced setting still counts in the category badge). Prototype flags: `?oldnames=1` shows the old product name under each setting, `?advanced=1` shows advanced settings, `?sec=<link|session|start|controls|input|picture|mic|voice|alerts|dev>` or a category name opens a category. Old tab names (e.g. `sec=Branding`) map to the closest new category.

## Access › Link & security (5)

Control who can open your link and what it reveals.

| Category | New name | Old name | Control | Default | Advanced? |
|---|---|---|---|---|---|
| Link & security | Require a password | Ask viewers for a password | Toggle | Off | No |
| Link & security |  ↳ Password | Password field | Password field | Empty | No |
| Link & security | Hide details in the link | Anonymous URL (hide all details from the link) | Toggle | Off | No |
| Link & security |  ↳ Link format (Beta) | Link type (Version 6 / Version 7 testing) | Segmented (Standard v6 / New v7 · Beta) | Standard v6 | Yes |
| Link & security | Streaming region | Select region | Dropdown (Global (auto) / United States / Europe / Asia Pacific / South America) | Global (auto) | No |

## Access › Session time (6)

Set how long sessions last and what happens when a viewer goes quiet.

| Category | New name | Old name | Control | Default | Advanced? |
|---|---|---|---|---|---|
| Session time | Max session length | Longest a session can last | Chips + minutes (15 / 30 / 60 / 120 + custom) | 15 min | No |
| Session time | Warn before session ends | Warn the viewer before the session ends | Number, min | 1 min | No |
| Session time | End idle sessions | End session when the viewer is idle | Toggle | On | No |
| Session time |  ↳ Idle time before warning | Minutes until log out countdown starts | Number, min | 5 min | No |
| Session time |  ↳ Warning countdown | Log out countdown timer length | Number, min | 1 min | No |
| Session time | Reconnect grace period | Keep the app running when a viewer loses connection | Number, sec, max 300 | 30 sec | Yes |

## Viewer › Start & loading (9)

What viewers see while they wait, load and press play.

| Category | New name | Old name | Control | Default | Advanced? |
|---|---|---|---|---|---|
| Start & loading | Start automatically | Autoplay (start without a click) | Toggle | On | No |
| Start & loading | Loading screen style | Customization type (Image / Video) | Segmented (Images / Video) | Images | No |
| Start & loading |  ↳ Loading video clips | Loading video clips (Video type) | Clip list + Add | None | No |
| Start & loading | Browser tab icon | Title bar icon (48×48 PNG) | Image upload | Eagle 3D image | No |
| Start & loading | Logo | Logo (transparent PNG) | Image upload | Eagle 3D image | No |
| Start & loading | Play button | Play button (400×400) | Image upload | Eagle 3D image | No |
| Start & loading | Loading animation | Loading image (GIF ~130×130) | Image upload | Eagle 3D image | No |
| Start & loading | Loading background | Loading background (1920×1080) | Image upload | Eagle 3D image | No |
| Start & loading | Waiting room background | Queue background (1920×1080) | Image upload | Eagle 3D image | No |

## Viewer › On-screen controls (9)

Choose which buttons and messages appear over the stream.

| Category | New name | Old name | Control | Default | Advanced? |
|---|---|---|---|---|---|
| On-screen controls | Settings button | Show the settings button over the stream | Toggle | On | No |
| On-screen controls |  ↳ Movable button | Let viewers move the settings button | Toggle | Off | No |
| On-screen controls | Fullscreen button | Fullscreen button | Toggle | On | No |
| On-screen controls |  ↳ iPhone video-only fullscreen | Show it where only video fullscreen is possible (iPhone) | Toggle | Off | No |
| On-screen controls | Screenshot button | Screenshot | Toggle | On | No |
| On-screen controls | Status messages | Show pop-up messages to viewers | Toggle | On | No |
| On-screen controls | Live captions | App captions | Toggle | Off | No |
| On-screen controls |  ↳ Caption language | Captions language | Dropdown (Viewer’s browser / English / Spanish / French / German / Portuguese / Japanese) | Viewer’s browser | No |
| On-screen controls | Lower-quality suggestion | Offer a smoother picture when the connection struggles | Toggle | On | No |

## Viewer › Mouse, touch & keyboard (4)

How the pointer, taps and keys behave inside the stream.

| Category | New name | Old name | Control | Default | Advanced? |
|---|---|---|---|---|---|
| Mouse, touch & keyboard | Show browser cursor | Show the viewer’s browser cursor | Toggle | On | No |
| Mouse, touch & keyboard | Mouse mode | Mouse control scheme (Hovering / Locked) | Segmented (Free pointer / Locked pointer) | Free pointer | No |
| Mouse, touch & keyboard | Taps act as mouse clicks | Phones & tablets: treat taps as mouse clicks | Toggle | Off | No |
| Mouse, touch & keyboard | Keyboard focus hint | Keyboard focus notice (iframe) | Toggle | On | Yes |

## Stream › Picture & performance (6)

Balance picture quality against the bandwidth viewers need.

| Category | New name | Old name | Control | Default | Advanced? |
|---|---|---|---|---|---|
| Picture & performance | Starting quality | Starting video quality | Segmented (Low / Medium / High / Ultra) | High | No |
| Picture & performance | Resolution | Browser resolution (Dynamic / Custom) | Segmented (Match viewer’s window / Fixed size) | Match viewer’s window | No |
| Picture & performance |  ↳ Fixed size | Browser resolution: Custom W×H | Width × height (px) | 1920 × 1080 | No |
| Picture & performance | Video codec | Codec (moved here from Developer) | Segmented (H264 · Recommended / AV1 / VP8 / VP9) | H264 | Yes |
| Picture & performance | Max bitrate | WebRTC max bitrate | Number, Mbps | 40 Mbps | Yes |
| Picture & performance | Max frame rate | Max frame rate | Number, fps | 60 fps | Yes |

## Audio › Microphone (7)

Let viewers send their voice into your application.

| Category | New name | Old name | Control | Default | Advanced? |
|---|---|---|---|---|---|
| Microphone | Viewer microphone | Use browser side microphone | Toggle | Off | No |
| Microphone |  ↳ Echo cancellation | Echo cancellation | Toggle | On | No |
| Microphone |  ↳ Noise suppression | Noise suppression | Toggle | On | No |
| Microphone |  ↳ Auto volume | Automatic gain control | Toggle | On | No |
| Microphone |  ↳ Mic bitrate | Max bitrate (6000–510000 bps) | Number, bps, max 510000 | 510000 bps | Yes |
| Microphone |  ↳ Sample rate | Sample rate (8000–48000 Hz) | Number, Hz, max 48000 | 48000 Hz | Yes |
| Microphone |  ↳ Show mic stats | Show microphone info in the info panel | Toggle | Off | Yes |

## Audio › Voice chat (5)

Let viewers in the same session talk to each other.

| Category | New name | Old name | Control | Default | Advanced? |
|---|---|---|---|---|---|
| Voice chat | Voice chat | Enable VoIP | Toggle | Off | No |
| Voice chat |  ↳ Room name | VoIP room (name) | Text | Empty | No |
| Voice chat |  ↳ Room size | People per voice room | Number, people | 5 people | No |
| Voice chat |  ↳ Join automatically | Join the voice chat at startup | Toggle | Off | No |
| Voice chat |  ↳ Toolbar buttons | Buttons viewers see | Checkbox grid | Microphone, Speaker, Camera, Share screen, Chat, People list, Captions | No |

## Admin › Alerts & emails (5)

Get emailed when viewers are turned away or the app crashes.

| Category | New name | Old name | Control | Default | Advanced? |
|---|---|---|---|---|---|
| Alerts & emails | Viewer limit reached | Email me when viewers are turned away (viewer limit full) | Toggle | On | No |
| Alerts & emails | No machine available | Email me when a machine could not start | Toggle | On | No |
| Alerts & emails | Crash report email | Email the crash log and crash dump to | Email field | Empty | No |
| Alerts & emails |  ↳ Attach Unreal minidump | Unreal crash dump (minidump) | Toggle | On | No |
| Alerts & emails |  ↳ Attach NVIDIA GPU dump | NVIDIA GPU crash dump | Toggle | Off | No |

## Admin › Developer (6)

Launch arguments, console commands and logging. Most projects can skip these.

| Category | New name | Old name | Control | Default | Advanced? |
|---|---|---|---|---|---|
| Developer | Launch arguments | Launch options (+ “Add a useful parameter”) | Text + “Add common argument” menu | `-RenderOffScreen -ResX=1920 -ResY=1080` | No |
| Developer | Allow URL arguments | Append parameters to URL | Toggle | Off | Yes |
| Developer | Skip patch pak files | Start without patch pak files | Toggle | Off | Yes |
| Developer | Startup console commands | Unreal console commands to run at start | Multi-line text | `stat fps ⏎ r.ScreenPercentage 100` | Yes |
| Developer | Log to browser console | Show the Unreal log in the browser console | Toggle | Off | Yes |
| Developer | Download crash log | Download the crash log to the viewer’s device | Toggle | Off | Yes |

Total: 62 settings in 10 categories.

## Notes

- Moved: **Codec** from Developer to Picture & performance (now "Video codec", Advanced). **Select region** from Developer to Link & security ("Streaming region"). **Show the Unreal log**, **Download the crash log** and **Start without patch pak files** stay in Developer; email alerts moved to Alerts & emails.
- Defaults come from the real product where known (session 15 min, warning 1 min, reconnect 30 sec, idle 5 min + 1 min countdown, bitrate 40 Mbps, 60 fps, mic bitrate 510000 bps, 48000 Hz, room size 5). Other defaults are prototype assumptions to confirm with engineering. Every old setting is mapped; nothing was dropped or invented.
