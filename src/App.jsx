import UserProfile from './UserProfile'
import profileImgIsaac from './assets/Magnolia Elder.png'
import profileImgChris from './assets/Festoso Dragon.png'
import './App.css'

function App() {
  return (
    <div>
      <UserProfile
      name = "Isaac Garcia"
      bio = "CS student, aspiring artist, avid reader, Cardfight!! Vanguard player"
      profilePic = {profileImgIsaac}
      altText = "Art of Magnolia Elder, illustrated by かわすみ"
      bgColor = "green"
      subColor= "goldenrod"
      textColor = "white"
      />

      <UserProfile
          name = "Chris"
          bio = "Gradguate from CSUN with degree in finance. Interested in art, architecture,
          queer film & media, writing, theater, and dance"
          profilePic = {profileImgChris}
          altText = "Art of Festoso Dragon, illustrated by 獣道"
          bgColor = "skyblue"
          subColor = "#C11C84"
          textColor = "black"
      />
    </div>
  )
}

export default App
