# Chemical Handbook: mobile app

Expo / React Native client for the [Chemical Handbook](../README.md) API.

```bash
cp .env.example .env    # EXPO_PUBLIC_API_URL = http://<your-computer-LAN-IP>:8080
npm install
npx expo start
```

Screens live in `app/(tabs)`: search (`explore`), directory with filters (`directory`), camera scanning (`camera`) and bookmarks (`bookmarks`). The API address is set in `constants/Api.ts` from the `.env` file.
