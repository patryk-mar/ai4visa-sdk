export default function Center(props) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        border: '1px solid red'
      }}
    >
      {props.children}
      Hello world
    </div>
  );
}
