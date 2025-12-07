# React-Native-Hospital-Input-App
A simple React Native mobile app built with Expo that allows the user to enter patient notes and display them using an alert. This project demonstrates:
User input with TextInput
Button interaction with TouchableOpacity
State management using useState
Alerts using Alert.alert()
Basic styling with StyleSheet.create()
A hospital-themed UI

🚀 Features
✔ Enter patient notes or medical information
✔ Save notes with a button
✔ Alert pops up showing the exact text the user typed
✔ Live text display showing current stored value
✔ Clean medical-inspired design

🧠 How It Works
The app uses:
useState to store the current input
TextInput to capture user text
TouchableOpacity as the button
Alert.alert() to display the saved input
StyleSheet.create() for styling
🛠️ Installation & Setup
1. Clone this repository:
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
2. Install dependencies:
cd your-project-folder
npm install
3. Start the Expo development server:
npx expo start
4. Run the app:
Press i for iOS simulator
Press a for Android emulator
Or scan the QR code using the Expo Go app on your phone

##Structure
app/
  ├── index.tsx        # Main hospital input screen
components/
  ├── Themed.tsx
  ├── (others)
README.md
package.json
