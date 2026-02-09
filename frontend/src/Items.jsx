export default function Items() {
  function logout() {
    localStorage.removeItem("token");
    window.location.reload();
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>Welcome! You are logged in 🎉</h2>

      <button onClick={logout}>Logout</button>
    </div>
  );
}
