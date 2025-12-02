const Winner = ({ player }: { player: string }) => {
  return (
    <>
      <h2>
        Winner is{" "}
        <span style={{ color: "green", textTransform: "uppercase" }}>
          {player}
        </span>
        !!!
      </h2>
      <img
        src="https://media.tenor.com/ejEmffduuQYAAAAj/happy-cat.gif"
        alt="Happi cat - you won!"
      />
    </>
  );
};

export default Winner;
