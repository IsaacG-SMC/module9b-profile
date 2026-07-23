function UserProfile({name, bio, profilePic, altText, bgColor, subColor, textColor}) {
    const profileStyle = {
        backgroundColor: bgColor,
        borderRadius: '25px',
        boxShadow: '10px 10px 15px 0px rgba(0, 0, 0, 0.5)',
        maxWidth: "500px",
        margin: "20px auto",
        padding: "10px",
        textAlign: "center",
    };

    const headerStyle = {
        fontFamily: "Times New Roman",
        fontSize: "50px",
        color: textColor,
        margin: "0 0 10px 0",
        paddingTop: "20px",
        textAlign: "center",
    };

    const imgStyle = {
        borderRadius: '50%',
        objectFit: "cover",
        width: "150px",
        border: "3px solid " + subColor,
        margin: '20px auto',
    };

    const textStyle = {
        textAlign: 'center',
        color: textColor,
        fontSize: "25px",
        fontFamily: "Times New Roman",
        padding: "10px",
    };

    return (
        <div className="UserProfile" style={profileStyle}>
            <h1 style={headerStyle}>
                {name} </h1>

            {/*Comments need to be in curly braces in div
            To use <img> in jsx, it needs to be imported and in curly braces*/}

            <img src = {profilePic} alt = {altText} style={imgStyle}></img>

            <p style={textStyle}> {bio} </p>
        </div>
    );
}

export default UserProfile;