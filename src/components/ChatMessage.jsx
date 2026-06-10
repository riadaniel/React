import RobotImage from '../assets/bot.webp'
import UserImage from '../assets/profile.jpg'
import './ChatMessage.css'
export function ChatMessage({message, sender}){
        return (
          <div className={sender==="user"?"user-message":"robot-message"
          }>
            {sender === "robot" && <img src={RobotImage} className="chat-message-image"  />}
            <div className="chat-message-text">
              {message}
              </div>
            {sender === "user" && <img src={UserImage }className="chat-message-image"  />}
          </div>
        )
      }