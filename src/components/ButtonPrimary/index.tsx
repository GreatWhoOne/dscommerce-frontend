import "./styles.css";

type PropsText = {
  text: string;
};
export default function ButtonPrimary({ text }: PropsText) {
  return (
    <>
      <div className="dsc-btn dsc-btn-blue">{text}</div>
    </>
  );
}
