#!/bin/bash

OLD_PKG="com.cnquotereguest"
NEW_PKG="com.cnquoterequest"

OLD_DIR="android/app/src/main/java/com/cnquotereguest"
NEW_DIR="android/app/src/main/java/com/cnquoterequest"

echo "Renaming Android package: $OLD_PKG → $NEW_PKG"

# 1. Update applicationId and namespace in build.gradle
sed -i '' "s/$OLD_PKG/$NEW_PKG/g" android/app/build.gradle

# 2. Rename Java package folder
if [ -d "$OLD_DIR" ]; then
  mv "$OLD_DIR" "$NEW_DIR"
else
  echo "⚠️  Old directory not found: $OLD_DIR"
fi

# 3. Update package declarations inside Java/Kotlin files
find android/app/src/main/java -type f \( -name "*.java" -o -name "*.kt" \) \
  -exec sed -i '' "s/$OLD_PKG/$NEW_PKG/g" {} +

# 4. Update AndroidManifest.xml files
find android/app/src -type f -name "AndroidManifest.xml" \
  -exec sed -i '' "s/$OLD_PKG/$NEW_PKG/g" {} +

echo "Cleaning project…"
cd android && ./gradlew clean && cd ..

echo "✅ Android package renaming completed!"
echo "➡ New package: $NEW_PKG"
