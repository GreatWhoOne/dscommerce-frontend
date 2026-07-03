import "./styles.css";

type PropsText = {
  text: string;
};

export default function ButtonInverse({ text }: PropsText) {
  return (
    <>
      <div className="dsc-btn dsc-btn-white">{text}</div>
    </>
  );
}
