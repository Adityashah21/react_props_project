import './Card.css';
const Card = ({hero}) => {
  return (
    <div className='Card'>
        <img src={hero.image} alt={hero.name} />
        <h2>{hero.name}</h2>
        <p><strong>Power:</strong>{hero.power}</p>
        <p><strong>Real Name:</strong>{hero.realName}</p>
        <p><strong>team:</strong>{hero.team}</p>
    </div>
  );
}

export default Card;
