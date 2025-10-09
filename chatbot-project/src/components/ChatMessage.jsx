import TinaProfileImage from '../assets/imgs/Tina.png';
import UserProfileImage from '../assets/imgs/User.png';
import './ChatMessage.css';

export function ChatMessage ({ message, sender }) {
        
        // const message = props.message;
        // const sender = props.sender;
        // const { message, sender } = props;

        /*
        if (sender ==='robot') {
          return (
            <div>
              <img src="./imgs/Tina.png" alt="Tina" width="50" />
              {message}
            </div>
          )
        }
        */
      
        return (
          <div className={
            sender === 'user' 
              ? 'chat-message-user' 
              : 'chat-message-robot'
          }>
            { sender === 'robot' && (
              <img src={TinaProfileImage} 
              alt="Tina" 
              className="chat-message-profile"
              />
            )}
            <div className="chat-message-text">
              { message }
            </div>
            { sender === 'user' && (
              <img src={UserProfileImage}
              alt="User"
              className="chat-message-profile"
              />
            ) }
          </div>
        );
      }