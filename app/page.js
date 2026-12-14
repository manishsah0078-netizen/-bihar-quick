export default function Home() {
  return (
    <main style={{fontFamily:"Arial", padding:"20px", background:"#f5f7fa", minHeight:"100vh"}}>
      <h1 style={{color:"#15803d", textAlign:"center"}}>Bihar Quick</h1>
      <p style={{textAlign:"center"}}>आपका अपना लोकल डिलीवरी ऐप</p>

      <input placeholder="अपना पता लिखें" style={{width:"100%",padding:"14px",marginBottom:"20px",boxSizing:"border-box"}} />

      <h2>हमारी सेवाएँ</h2>
      <div style={{display:"flex",gap:"10px",flexWrap:"wrap"}}>
        {["किराना","सब्जियाँ","फल","दूध","नाश्ता","दवाइयाँ"].map(item => (
          <div key={item} style={{background:"white",padding:"20px",borderRadius:"12px",flex:"1 1 100px",textAlign:"center"}}>
            🛍️ {item}
          </div>
        ))}
      </div>

      <h2>स्वागत है!</h2>
      <p>अब घर बैठे सामान मँगाएँ।</p>
      <button style={{background:"#15803d",color:"white",padding:"15px",border:0,borderRadius:"8px",width:"100%"}}>
        ऑर्डर शुरू करें
      </button>
    </main>
  );
}
