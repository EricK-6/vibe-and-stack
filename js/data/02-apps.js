SB.cat({ id: "mobile", layer: "apps", name: "Mobile App Framework", pick: "one",
  what: "How you build apps for iPhone and Android. Native means one codebase per platform. Cross-platform means one codebase for both.",
  analogy: "Building one food truck that can park anywhere, or a custom kiosk for each mall." }, [
  ["expo", "Expo", "s:expo", "The easiest way to start with React Native: run your app on your phone in minutes, then build and publish it from the cloud.", 1, 1, "", "rn"],
  ["reactnative", "React Native", "d:react", "Build iOS and Android apps with JavaScript and React components that render real native UI.", 2, 1, "", "rn"],
  ["flutter", "Flutter", "d:flutter", "Google's toolkit to build iOS, Android, web and desktop apps from one Dart codebase with custom, polished UI.", 2, 1],
  ["swiftui", "Swift + SwiftUI (iOS)", "d:swift", "Apple's native way to build iPhone and iPad apps, with the best performance and the newest Apple features.", 2, 1],
  ["compose", "Kotlin + Jetpack Compose (Android)", "d:jetpackcompose|s:jetpackcompose|d:kotlin", "Google's modern native toolkit for Android interfaces, written in Kotlin.", 2, 1],
  ["android-java", "Java + Android Views", "d:android", "The classic way to build Android apps with XML layouts. Common in older apps.", 2, 0],
  ["kmp", "Kotlin Multiplatform", "d:kotlin", "Share business logic (and optionally UI) between Android, iOS, web and desktop in Kotlin.", 3, 0],
  ["ionic", "Ionic", "d:ionic", "Build mobile apps with web technology (HTML, CSS, JS) and native-looking UI components.", 1, 0, "fe:js"],
  ["capacitor", "Capacitor", "d:capacitor|s:capacitor", "Wrap any web app into a native iOS or Android app with access to device features.", 1, 0, "fe:js"],
  ["maui", ".NET MAUI", "d:dotnetcore|d:dot-net", "Microsoft's cross-platform framework for mobile and desktop apps in C#.", 2, 0],
  ["nativescript", "NativeScript", "d:nativescript|s:nativescript", "Call native iOS and Android APIs directly from JavaScript or TypeScript.", 3, 0],
  ["xamarin", "Xamarin", "d:xamarin", "Microsoft's older C# mobile framework, retired in 2024 in favor of .NET MAUI.", 2, 0],
  ["cordova", "Apache Cordova", "d:cordova|s:apachecordova", "The original web-to-mobile wrapper. Mostly legacy now; Capacitor is its successor.", 1, 0, "fe:js"]
]);

SB.cat({ id: "mobile-tools", layer: "apps", name: "Mobile Publishing & Tools", pick: "many",
  what: "Tools to test, build, ship and earn money from mobile apps in the App Store and Google Play.",
  analogy: "The delivery trucks and cash registers for your app." }, [
  ["appstore", "App Store Connect", "s:appstore|d:apple", "Publish and manage iOS apps on Apple's App Store, including TestFlight beta testing.", 2, 1],
  ["playconsole", "Google Play Console", "s:googleplay", "Publish and manage Android apps on Google Play.", 1, 1],
  ["fastlane", "fastlane", "s:fastlane", "Automates screenshots, code signing, builds and releases for iOS and Android.", 2, 0],
  ["eas", "EAS (Expo Application Services)", "s:expo", "Cloud builds, store submissions and over-the-air updates for Expo apps.", 1, 0, "expo"],
  ["crashlytics", "Firebase Crashlytics", "d:firebase", "Real-time crash reports for mobile apps.", 1, 0, "firebase"],
  ["revenuecat", "RevenueCat", "s:revenuecat|g:💰", "In-app purchases and subscriptions for iOS, Android and web with one SDK.", 1, 0],
  ["bitrise", "Bitrise", "s:bitrise", "CI/CD built specifically for mobile apps.", 2, 0],
  ["codemagic", "Codemagic", "s:codemagic|g:🪄", "CI/CD made for Flutter and other mobile apps.", 1, 0]
]);

SB.cat({ id: "desktop", layer: "apps", name: "Desktop App Framework", pick: "one",
  what: "Frameworks for apps installed on Windows, macOS or Linux, such as editors, chat apps and tools.",
  analogy: "A permanent store building instead of a market stall." }, [
  ["electron", "Electron", "d:electron", "Build desktop apps with web technology (used by VS Code, Slack and Discord). Ships its own Chromium browser.", 1, 1, "fe:js"],
  ["tauri", "Tauri", "d:tauri|s:tauri", "Lightweight desktop (and mobile) apps with a web frontend and a Rust core. Much smaller than Electron.", 2, 1, "fe:js"],
  ["qt", "Qt", "d:qt", "Powerful cross-platform C++ framework (also usable from Python) for native desktop and embedded UIs.", 3, 0],
  ["wpf", "WPF", "d:dot-net|d:dotnetcore", "Microsoft's mature framework for Windows desktop apps in C# and XAML.", 2, 0],
  ["winui", "WinUI 3", "d:windows11|s:windows", "Microsoft's newest native UI framework for Windows apps.", 2, 0],
  ["winforms", "Windows Forms", "d:dot-net", "Simple drag-and-drop Windows desktop UI in C#. Old but easy.", 1, 0],
  ["avalonia", "Avalonia UI", "d:avaloniaui|s:avalonia", "Cross-platform .NET UI framework for Windows, macOS and Linux, inspired by WPF.", 2, 0],
  ["gtk", "GTK", "d:gtk", "Open-source toolkit behind the GNOME Linux desktop. Usable from C, Python, Rust and more.", 3, 0],
  ["javafx", "JavaFX", "d:java", "Java's modern toolkit for rich desktop applications.", 2, 0],
  ["swing", "Java Swing", "d:java", "Java's classic desktop UI toolkit, still found in many enterprise tools.", 2, 0],
  ["appkit", "SwiftUI / AppKit (macOS)", "d:apple", "Apple's native frameworks for Mac apps.", 2, 0],
  ["flutter-desktop", "Flutter Desktop", "d:flutter", "Ship Windows, macOS and Linux apps from the same Flutter code as your mobile app.", 2, 0],
  ["compose-desktop", "Compose Multiplatform", "d:kotlin", "JetBrains' declarative UI toolkit for desktop and more, written in Kotlin.", 3, 0],
  ["nwjs", "NW.js", "d:nwjs|s:nwdotjs", "Similar to Electron: desktop apps from web technology plus Node.js.", 2, 0, "fe:js"],
  ["neutralino", "Neutralinojs", "s:neutralinojs|g:🪶", "Very lightweight desktop apps that use the operating system's built-in web view.", 2, 0, "fe:js"],
  ["wails", "Wails", "s:wails|g:🐹", "Build desktop apps with a Go backend and a web frontend.", 2, 0, "fe:js"],
  ["wxwidgets", "wxWidgets", "d:wxwidgets|g:🪟", "C++ library that uses each platform's own native widgets.", 3, 0]
]);

SB.cat({ id: "game", layer: "apps", name: "Game Engine", pick: "one",
  what: "A game engine handles graphics, physics, sound and input so you can focus on gameplay.",
  analogy: "A film studio with cameras, lights and props ready to go." }, [
  ["unity", "Unity", "d:unity", "The most widely used engine for 2D, 3D, mobile and VR games. Scripted in C#.", 2, 1],
  ["unreal", "Unreal Engine", "d:unrealengine", "AAA-quality 3D engine with stunning graphics. Use Blueprints (visual scripting) or C++.", 3, 1],
  ["godot", "Godot", "d:godot", "Free, open-source engine for 2D and 3D. Lightweight and very beginner friendly with GDScript.", 1, 1],
  ["gamemaker", "GameMaker", "s:gamemaker", "Easy 2D game engine with drag-and-drop and its own scripting language.", 1, 0],
  ["defold", "Defold", "s:defold|g:🎮", "Free, lightweight 2D and 3D engine scripted in Lua.", 2, 0],
  ["cocos", "Cocos Creator", "s:cocos|g:🥥", "Popular engine for 2D and 3D mobile and web games, especially in Asia.", 2, 0],
  ["bevy", "Bevy", "d:bevyengine|s:bevy", "Data-driven game engine built in Rust using an ECS (entity component system) architecture.", 3, 0],
  ["phaser", "Phaser", "d:phaser|s:phaser", "Fast, fun 2D game framework for the browser in JavaScript.", 1, 0, "fe:js"],
  ["playcanvas", "PlayCanvas", "s:playcanvas", "Web-first 3D engine with a collaborative online editor.", 2, 0],
  ["construct", "Construct 3", "s:construct3|g:🧩", "No-code 2D game maker that runs in the browser.", 1, 0],
  ["rpgmaker", "RPG Maker", "g:🗡️", "Make classic role-playing games with little or no coding.", 1, 0],
  ["pygame", "Pygame", "d:pygame", "Make simple 2D games in Python. Great for learning.", 1, 0],
  ["love2d", "LÖVE", "d:love2d|g:❤️", "Lightweight framework for 2D games in Lua.", 1, 0],
  ["monogame", "MonoGame", "d:monogame|s:monogame", "C# framework for 2D and 3D games, the successor to Microsoft XNA.", 2, 0],
  ["cryengine", "CRYENGINE", "s:cryengine", "High-end 3D engine known for photorealistic graphics.", 3, 0],
  ["o3de", "O3DE", "s:o3de|g:🧊", "Open 3D Engine: an open-source, AAA-capable engine from the Linux Foundation.", 3, 0],
  ["roblox", "Roblox Studio", "s:robloxstudio|s:roblox", "Build and publish games on Roblox using Luau scripting, with a huge built-in audience.", 1, 0]
]);
