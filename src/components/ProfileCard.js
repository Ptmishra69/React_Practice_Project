import "./ProfileCard.css"

function ProfileCard(props) {

    let name = props.name;
    let image = props.image;
    let discription = props.discription;
    return (

        <div className="profile-card">
            <img src={image} className="profile-image"/>
            <div className="profile-name">{name}</div>
            <p className="profile-description">{discription}</p>
        </div>
    ) 
}

export default ProfileCard