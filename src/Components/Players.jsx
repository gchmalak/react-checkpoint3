import { Card, Badge } from "react-bootstrap";
// players component
export default function Player({
  name,
  team,
  nationality,
  jerseyNumber,
  age,
  image,
}) {
  return (
    <Card className="player-card">
      <Card.Img
        variant="top"
        src={image}
        alt={name}
        className="player-card-img"
      />
      <Card.Body>
        <div className="player-card-header">
          <Card.Title className="player-name">{name}</Card.Title>
          <Badge bg="warning" text="dark" className="player-jersey">
            #{jerseyNumber}
          </Badge>
        </div>
        <Card.Text className="player-details">
          <span>🏟️ {team}</span>
          <br />
          <span>🌍 {nationality}</span>
          <br />
          <span>🎂 Age: {age}</span>
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/220x200?text=No+Image",
};
