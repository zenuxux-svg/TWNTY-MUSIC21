# FIKKY MUSIC

A cross-platform music-player foundation built with Expo, React Native, TypeScript and Expo AV.

## Included now
- Android, iOS and web app shell using Expo Router
- Liquid-glass-inspired dark interface and responsive layouts
- Home, Explore, Library and Search tabs
- Real audio playback for audio files selected from the device
- Play/pause, seek, previous/next, queue, repeat and shuffle
- Favorites, recently played, playlists and persistent player state
- Light/dark theme toggle
- Search across the starter catalog and imported tracks

## Requirements
- Node.js 20 LTS or newer
- npm
- Expo Go for quick Android/iOS testing, or Android Studio / Xcode for native builds

## Run
```bash
npm install
npx expo install --fix
npm run start
```
Then press `a` for Android, `i` for iOS (macOS required for local iOS simulator), or `w` for web.
For a phone, scan the QR code with Expo Go. Keep the phone and computer on the same network.

## Add music
Open Library and choose **Import audio**. Select an audio file you own or have permission to use. The app plays the selected file locally. Starter catalog entries are sample metadata and are not falsely presented as playable tracks.

For a playable online track, add a track object with a direct HTTPS audio URL from a provider that explicitly permits streaming and redistribution in your intended app. Check the provider's license and terms before shipping. Do not scrape Spotify, YouTube, Apple Music or other services.

## Important production work still required
This repository is a functional client foundation, not a launched commercial streaming service. Before public release:
1. Configure Supabase project URL/anon key through environment variables; never put service-role keys in the app.
2. Add authentication, database tables, row-level security, storage policies and server-side authorization.
3. Integrate a licensed music catalog/provider and royalty/compliance workflow. A UI cannot grant music rights.
4. Add background audio controls, lock-screen metadata, audio focus, offline-download rules and platform-specific QA. Expo AV is suitable for this starter; evaluate a maintained native playback stack for production background playback.
5. Add lyrics from a licensed lyrics provider; the current lyrics panel is a clear placeholder.
6. Add automated tests, crash reporting, privacy policy and accessibility review.

## Suggested Supabase tables
- profiles(id uuid references auth.users, display_name text, avatar_url text)
- playlists(id uuid, user_id uuid, name text, created_at timestamptz)
- playlist_tracks(playlist_id uuid, track_id text, position int)
- favorites(user_id uuid, track_id text, created_at timestamptz)
- listening_history(id uuid, user_id uuid, track_id text, played_at timestamptz)

Enable RLS on every user-owned table and scope every policy to `auth.uid() = user_id`.

## Project structure
```text
app/                  Expo Router routes
src/components/       Reusable UI
src/data/             Starter catalog
src/store/            Zustand state + persistence
src/theme/            Colors and theme tokens
src/types/            Domain types
```
