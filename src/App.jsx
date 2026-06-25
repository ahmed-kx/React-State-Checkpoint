import React from 'react'

export default class App extends React.Component {
  state = {
    person: {
      fullName: 'Jane Doe',
      bio: 'A passionate frontend developer who loves crafting beautiful user interfaces and solving complex problems with clean, elegant code.',
      imgSrc: 'https://i.pinimg.com/736x/b2/4f/6f/b24f6f8a40671b67b98221c102cba557.jpg',
      profession: 'Frontend Developer',
    },
    show: false,
    timeSinceMounted: 0,
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prev) => ({
        timeSinceMounted: prev.timeSinceMounted + 1,
      }))
    }, 1000)
  }

  componentWillUnmount() {
    clearInterval(this.interval)
  }

  toggleShow = () => {
    this.setState((prev) => ({ show: !prev.show }))
  }

  render() {
    const { person, show, timeSinceMounted } = this.state

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 flex flex-col items-center justify-center p-6 font-sans">

        {/* Glowing background blobs */}
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600 opacity-20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-500 opacity-20 rounded-full blur-[120px]" />
        </div>

        {/* Timer */}
        <div className="mb-8 flex flex-col items-center gap-1">
          <div
            className="w-28 h-28 rounded-full flex flex-col items-center justify-center shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(79,70,229,0.15))',
              border: '2px solid rgba(124,58,237,0.4)',
              boxShadow: '0 0 40px rgba(124,58,237,0.25), inset 0 0 20px rgba(124,58,237,0.1)',
            }}
          >
            <span className="text-3xl font-black text-white tracking-tight">{timeSinceMounted}s</span>
            <span className="text-xs text-purple-400 font-medium tracking-widest uppercase mt-0.5">Uptime</span>
          </div>
          <p className="text-slate-500 text-xs tracking-wide mt-2">since component mounted</p>
        </div>

        {/* Toggle Button */}
        <button
          onClick={this.toggleShow}
          className="mb-10 relative px-8 py-3.5 rounded-2xl font-semibold text-white text-base tracking-wide overflow-hidden group transition-all duration-300 shadow-xl"
          style={{
            background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
            boxShadow: '0 0 30px rgba(124, 58, 237, 0.4)',
          }}
        >
          <span className="relative z-10">
            {show ? '✕  Hide Profile' : '✦  View Profile'}
          </span>
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
        </button>

        {/* Profile Card */}
        {show && (
          <div
            className="w-full max-w-sm rounded-3xl p-px shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.2), rgba(255,255,255,0.05))',
            }}
          >
            <div className="bg-slate-900/80 backdrop-blur-xl rounded-3xl p-8 flex flex-col items-center">

              {/* Avatar with glow ring */}
              <div
                className="mb-5 rounded-full p-1"
                style={{
                  background: 'linear-gradient(135deg, #7c3aed, #4f46e5, #06b6d4)',
                }}
              >
                <img
                  src={person.imgSrc}
                  alt={person.fullName}
                  className="w-28 h-28 rounded-full object-cover border-4 border-slate-900"
                />
              </div>

              {/* Name */}
              <h2 className="text-2xl font-bold text-white tracking-tight mb-1">
                {person.fullName}
              </h2>

              {/* Profession Badge */}
              <span
                className="mt-1 mb-5 text-xs font-semibold px-4 py-1.5 rounded-full tracking-widest uppercase"
                style={{
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(79,70,229,0.3))',
                  border: '1px solid rgba(124,58,237,0.5)',
                  color: '#a78bfa',
                }}
              >
                {person.profession}
              </span>

              {/* Divider */}
              <div className="w-16 h-px bg-white/10 mb-5" />

              {/* Bio */}
              <p className="text-slate-400 text-center text-sm leading-relaxed">
                {person.bio}
              </p>

              {/* Social-style stat row */}
              <div className="mt-6 w-full grid grid-cols-3 divide-x divide-white/10 text-center">
                <div className="px-2">
                  <div className="text-white font-bold text-lg">48</div>
                  <div className="text-slate-500 text-xs mt-0.5">Projects</div>
                </div>
                <div className="px-2">
                  <div className="text-white font-bold text-lg">12k</div>
                  <div className="text-slate-500 text-xs mt-0.5">Followers</div>
                </div>
                <div className="px-2">
                  <div className="text-white font-bold text-lg">320</div>
                  <div className="text-slate-500 text-xs mt-0.5">Following</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    )
  }
}