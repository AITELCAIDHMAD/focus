export default function App() {
  const openSettings = () => {
    chrome.tabs.create({ url: chrome.runtime.getURL("src/react-page/index.html") })
  }

  return (
    <div style={{
      padding: '20px',
      minWidth: '300px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      alignItems: 'center'
    }}>
      <h1 style={{
        margin: '0',
        fontSize: '20px',
        fontWeight: '600'
      }}>Focus: Block Distractions</h1>
      <button
        onClick={openSettings}
        style={{
          padding: '10px 20px',
          fontSize: '14px',
          fontWeight: '500',
          backgroundColor: '#646cff',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          transition: 'background-color 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#535bf2'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#646cff'}
      >
        Open Settings
      </button>
    </div>
  )
}