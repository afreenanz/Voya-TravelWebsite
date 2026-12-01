// auth/auth.jsx — Voya sign in / sign up / email link (compiled to auth.js by scripts/build_frontend.mjs)
const { useState, useEffect, useRef, useCallback } = React;

/* ── Tiny icon set ─────────────────────────────────────────── */
const Icon = {
  mail: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  ),
  person: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  arrow: (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
    </svg>
  ),
  check: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  pin: (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#EF9F27" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="10" r="3"/><path d="M12 22s-7-7.58-7-12a7 7 0 0 1 14 0c0 4.42-7 12-7 12z"/>
    </svg>
  ),
  mailLarge: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--voya-ocean)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  ),
  alert: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#EF9F27" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  ),
  checkLarge: (
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  lock: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>
  ),
};

const GoogleLogo = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57C21.36 18.25 22.56 15.47 22.56 12.25z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

/* ── Brand panel (left) ─────────────────────────────────────── */
function BrandPanel({ theme }) {
  const isDark = theme !== 'cream';
  const panelBg = { navy: '#0C447C', ocean: '#1E62AC', cream: '#F1EFE8' }[theme];
  const fg       = isDark ? '#fff' : '#0C447C';
  const fgMuted  = isDark ? 'rgba(255,255,255,0.58)' : 'rgba(12,68,124,0.58)';
  const cardBg   = isDark ? 'rgba(255,255,255,0.09)' : '#fff';
  const cardBorder = isDark ? 'rgba(255,255,255,0.13)' : 'rgba(12,68,124,0.08)';
  const logoSrc  = isDark ? '/shared/assets/voya-logo-dark.png' : '/shared/assets/voya-logo-light.png';
  const routeClr = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(55,138,221,0.22)';

  const trips = [
    { city: 'Lisbon, Portugal', dates: 'May 14 – May 20 · 6 days', status: 'Booked',   sc: '#2FA56A', sb: isDark ? 'rgba(47,165,106,0.2)'   : 'rgba(47,165,106,0.12)' },
    { city: 'Kyoto, Japan',     dates: 'Jun 2 – Jun 8 · 7 days',   status: 'Planning', sc: '#EF9F27', sb: isDark ? 'rgba(239,159,39,0.2)'  : 'rgba(239,159,39,0.12)' },
  ];

  const avatarColors = ['#6FAAEA','#378ADD','#EF9F27','#2FA56A'];

  return (
    <div style={{ background: panelBg, padding: '44px 44px 44px 48px', display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', overflow: 'hidden' }}>

      {/* Route SVG */}
      <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }} viewBox="0 0 480 900" fill="none" preserveAspectRatio="xMidYMid slice">
        <path className="route-path" d="M 390 60 C 310 190, 110 240, 190 420 S 55 610, 145 760" stroke={routeClr} strokeWidth="2" strokeLinecap="round" fill="none"/>
        <g transform="translate(382,52) rotate(28)" style={{ opacity: isDark ? 0.45 : 0.4 }}>
          <path d="M0-13 L4.5 0 L0 3.5 L-4.5 0 Z" fill={isDark ? '#fff' : '#378ADD'}/>
          <path d="M-4.5 0 L-3 6.5 L0 3.5" fill={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(55,138,221,0.4)'}/>
        </g>
        <g className="pin-drop" transform="translate(145,760)">
          <circle r="11" fill="#EF9F27" opacity="0.92"/>
          <circle r="4.5" fill="rgba(255,255,255,0.9)"/>
        </g>
        <circle cx="300" cy="320" r="4" fill="rgba(239,159,39,0.35)"/>
        <circle cx="88"  cy="480" r="3" fill={isDark ? 'rgba(255,255,255,0.2)' : 'rgba(55,138,221,0.2)'}/>
      </svg>

      {/* Logo */}
      <div className="brand-content" style={{ marginBottom: 'auto', paddingBottom: 28 }}>
        <img src={logoSrc} alt="Voya" style={{ height: 34, objectFit:'contain', objectPosition:'left' }}/>
      </div>

      {/* Hero copy */}
      <div className="brand-content" style={{ marginBottom: 34 }}>
        <h1 style={{ fontFamily:'var(--font-display)', fontSize: 50, fontWeight: 700, color: fg, lineHeight: 1.0, letterSpacing:'-0.025em', margin:'0 0 14px' }}>
          Travel more.<br/>Plan less.
        </h1>
        <p style={{ fontFamily:'var(--font-accent)', fontStyle:'italic', fontSize: 17, color: fgMuted, lineHeight: 1.45, margin: 0, maxWidth: 290 }}>
          Your cute smart travel friend who already planned everything.
        </p>
      </div>

      {/* Trip cards */}
      <div style={{ display:'flex', flexDirection:'column', gap: 10, marginBottom: 40 }}>
        {trips.map((trip, i) => (
          <div key={trip.city} className={`trip-card-${i+1}`} style={{
            background: cardBg, border:`1px solid ${cardBorder}`,
            borderRadius:'var(--radius-lg)', padding:'12px 15px',
            display:'flex', alignItems:'center', gap: 11,
            backdropFilter: isDark ? 'blur(10px)' : 'none',
            boxShadow: isDark ? 'none' : 'var(--shadow-sm)',
            transform: `translateX(${i * -5}px)`,
          }}>
            <div style={{ width:34, height:34, borderRadius:'var(--radius-sm)', background:'rgba(239,159,39,0.16)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              {Icon.pin}
            </div>
            <div style={{ flex:1, minWidth:0 }}>
              <p style={{ margin:0, fontFamily:'var(--font-body)', fontWeight:600, fontSize:13.5, color:fg, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{trip.city}</p>
              <p style={{ margin:'2px 0 0', fontFamily:'var(--font-body)', fontSize:12, color:fgMuted }}>{trip.dates}</p>
            </div>
            <div style={{ background:trip.sb, color:trip.sc, padding:'3px 9px', borderRadius:'var(--radius-pill)', fontSize:11, fontWeight:700, fontFamily:'var(--font-body)', flexShrink:0 }}>
              {trip.status}
            </div>
          </div>
        ))}
      </div>

      {/* Trust signal */}
      <div className="brand-content" style={{ display:'flex', alignItems:'center', gap:10 }}>
        <div style={{ display:'flex' }}>
          {avatarColors.map((c, i) => (
            <div key={i} style={{ width:26, height:26, borderRadius:'50%', background:c, border:`2px solid ${panelBg}`, marginLeft: i > 0 ? -7 : 0, flexShrink:0 }}/>
          ))}
        </div>
        <p style={{ margin:0, fontFamily:'var(--font-body)', fontSize:13, color:fgMuted }}>
          Free to use · no card needed
        </p>
      </div>
    </div>
  );
}

/* ── Input field ────────────────────────────────────────────── */
function Field({ label, type='text', placeholder, value, onChange, hint, leadIcon }) {
  const [focused, setFocused] = useState(false);

  return (
    <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
      <label style={{ fontFamily:'var(--font-body)', fontSize:13, fontWeight:600, color:'var(--fg-2)', letterSpacing:'-0.01em' }}>
        {label}
      </label>
      <div style={{ position:'relative', display:'flex', alignItems:'center' }}>
        {leadIcon && (
          <span style={{ position:'absolute', left:14, pointerEvents:'none', color: focused ? 'var(--voya-ocean)' : 'var(--fg-muted)', transition:'color 140ms', display:'flex', alignItems:'center' }}>
            {leadIcon}
          </span>
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={()  => setFocused(false)}
          style={{
            width:'100%', fontFamily:'var(--font-body)', fontSize:15,
            padding:`13px 16px 13px ${leadIcon ? '42px' : '16px'}`,
            borderRadius:'var(--radius-md)',
            border:`1.5px solid ${focused ? 'var(--voya-ocean)' : 'var(--border-default)'}`,
            background:'#fff', color:'var(--fg-1)', outline:'none',
            boxShadow: focused ? '0 0 0 4px rgba(55,138,221,0.11)' : 'var(--shadow-xs)',
            transition:'border-color 140ms, box-shadow 140ms',
          }}
        />
      </div>
      {hint && <p style={{ margin:0, fontFamily:'var(--font-body)', fontSize:12, color:'var(--fg-muted)', lineHeight:1.45 }}>{hint}</p>}
    </div>
  );
}

/* ── Loading dots ──────────────────────────────────────────── */
function Dots() {
  return (
    <span style={{ display:'inline-flex', gap:4, alignItems:'center' }}>
      {[0,1,2].map(i => (
        <span key={i} style={{ width:6, height:6, borderRadius:'50%', background:'rgba(255,255,255,0.9)', display:'inline-block', animation:`dotPulse 1.2s ease-in-out ${i*0.18}s infinite` }}/>
      ))}
    </span>
  );
}

/* ── OTP Input ──────────────────────────────────────────────── */
function OTPInput({ otp, setOtp, error, shake, disabled }) {
  const inputRefs = useRef([]);

  useEffect(() => {
    setTimeout(() => inputRefs.current[0]?.focus(), 80);
  }, []);

  /* Re-focus first box when cleared after error */
  useEffect(() => {
    if (otp.every(d => d === '')) {
      setTimeout(() => inputRefs.current[0]?.focus(), 80);
    }
  }, [otp]);

  const handleChange = (index, e) => {
    const val = e.target.value.replace(/\D/g, '');
    if (!val) {
      const next = [...otp];
      next[index] = '';
      setOtp(next);
      return;
    }
    const next = [...otp];
    next[index] = val[val.length - 1];
    setOtp(next);
    if (index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace') {
      if (otp[index]) {
        const next = [...otp];
        next[index] = '';
        setOtp(next);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        const next = [...otp];
        next[index - 1] = '';
        setOtp(next);
      }
    } else if (e.key === 'ArrowLeft'  && index > 0) inputRefs.current[index - 1]?.focus();
    else if   (e.key === 'ArrowRight' && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const next = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i];
    setOtp(next);
    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const allFilled  = otp.every(d => d !== '');
  const wrapperCls = `${shake ? 'otp-shake' : ''} ${allFilled && !error ? 'otp-complete' : ''}`.trim();

  return (
    <div className={wrapperCls} style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={el => inputRefs.current[index] = el}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={digit}
          disabled={disabled}
          onChange={e => handleChange(index, e)}
          onKeyDown={e => handleKeyDown(index, e)}
          onPaste={handlePaste}
          onFocus={e => e.target.select()}
          style={{
            width: 54, height: 62, textAlign: 'center',
            fontSize: 26, fontFamily: 'var(--font-display)', fontWeight: 700,
            borderRadius: 'var(--radius-md)',
            border: `2px solid ${error ? '#ef4444' : digit ? 'var(--voya-ocean)' : 'var(--border-default)'}`,
            background: error ? '#fef2f2' : digit ? 'rgba(55,138,221,0.04)' : '#fff',
            color: error ? '#ef4444' : 'var(--voya-navy)',
            outline: 'none',
            transition: 'border-color 140ms, box-shadow 140ms, background 140ms',
            boxShadow: digit && !error ? '0 0 0 3px rgba(55,138,221,0.1)' : 'var(--shadow-xs)',
            cursor: disabled ? 'not-allowed' : 'text',
            opacity: disabled ? 0.65 : 1,
          }}
        />
      ))}
    </div>
  );
}

/* ── Shared CTA button ─────────────────────────────────────── */
function CTAButton({ onClick, type='button', disabled, loading, children, fullWidth=true }) {
  const base = {
    width: fullWidth ? '100%' : 'auto',
    fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15,
    padding: '15px 28px', borderRadius: 'var(--radius-pill)', border: 'none',
    background: 'var(--voya-ocean)', color: '#fff',
    boxShadow: '0 6px 20px rgba(55,138,221,0.28)',
    cursor: disabled || loading ? (loading ? 'wait' : 'not-allowed') : 'pointer',
    opacity: disabled && !loading ? 0.6 : 1,
    transition: 'all 220ms cubic-bezier(0.2,0.8,0.2,1)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
  };
  return (
    <button type={type} disabled={disabled || loading} style={base} onClick={onClick}
      onMouseEnter={e => { if (!disabled && !loading) { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 10px 28px rgba(55,138,221,0.36)'; }}}
      onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 6px 20px rgba(55,138,221,0.28)'; }}
    >
      {loading ? <Dots/> : children}
    </button>
  );
}

/* ── Auth form ──────────────────────────────────────────────── */
function AuthForm({ mode, setMode }) {
  const [name,         setName]         = useState('');
  const [email,        setEmail]        = useState('');
  const [step,         setStep]         = useState('entry');
  const [otpContext,   setOtpContext]   = useState('login');
  const [otp,          setOtp]          = useState(['','','','','','']);
  const [otpError,     setOtpError]     = useState('');
  const [otpShake,     setOtpShake]     = useState(false);
  const [loading,      setLoading]      = useState(false);
  const [resend,       setResend]       = useState(30);
  const [password,    setPassword]    = useState('');
  const [confirmPwd,  setConfirmPwd]  = useState('');
  const [useOtp,      setUseOtp]      = useState(false);
  const [pwdError,    setPwdError]    = useState(() => new URLSearchParams(window.location.search).get('error') || '');
  const cooldownRef = useRef(null);
  const isLogin = mode === 'login';

  /* Reset to entry when mode toggle changes */
  useEffect(() => {
    setStep('entry');
    setOtp(['','','','','','']);
    setOtpError('');
    setLoading(false);
    setPassword('');
    setConfirmPwd('');
    setPwdError('');
    setUseOtp(false);
  }, [mode]);

  /* Resend countdown when entering OTP screen */
  useEffect(() => {
    if (step === 'otp') {
      setResend(30);
      clearInterval(cooldownRef.current);
      cooldownRef.current = setInterval(() => {
        setResend(prev => {
          if (prev <= 1) { clearInterval(cooldownRef.current); return 0; }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(cooldownRef.current);
  }, [step]);

  /* Auto-verify when all 6 digits are entered */
  useEffect(() => {
    if (step === 'otp' && otp.every(d => d !== '') && !loading) {
      doVerify(otp.join(''));
    }
  }, [otp]);

  const triggerShake = () => {
    setOtpShake(true);
    setTimeout(() => setOtpShake(false), 500);
  };

  const validEmail = (v) => /^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/.test(v.trim());

  const finishLogin = (data, context) => {
    Voya.setSession(data.token, data.user);
    setOtpContext(context);
    setStep('success');
    setTimeout(() => window.location.replace(Voya.nextFromQuery()), 1200);
  };

  /* Returns an error message, or '' on success */
  const doSendOTP = async () => {
    const r = await Voya.api('/api/send-otp', { method: 'POST', body: { email: email.trim() } });
    return r.ok ? '' : r.error;
  };

  const doVerify = async (code) => {
    if (code.length < 6 || loading) return;
    setLoading(true);
    setOtpError('');
    const r = await Voya.api('/api/verify-otp', { method: 'POST', body: { email: email.trim(), code } });
    setLoading(false);
    if (r.ok) { finishLogin(r.data, otpContext); return; }
    setOtpError(r.error || 'Invalid or expired code. Please try again.');
    triggerShake();
    setTimeout(() => setOtp(['','','','','','']), 350);
  };

  /* Login: check email → route to OTP or no-account */
  const handleLoginContinue = async (e) => {
    e.preventDefault();
    if (!validEmail(email)) { setPwdError('Please enter a valid email address.'); return; }
    setLoading(true);
    setPwdError('');
    const r = await Voya.api('/api/check-email', { method: 'POST', body: { email: email.trim() } });
    if (!r.ok) { setLoading(false); setPwdError(r.error); return; }
    if (!r.data.exists) { setLoading(false); setStep('no-account'); return; }
    Voya.rememberNext();
    const sendError = await doSendOTP();
    setLoading(false);
    if (sendError) { setPwdError(sendError); return; }
    setOtpContext('login');
    setStep('otp');
  };

  /* Login: password-based */
  const handleLoginPassword = async (e) => {
    e.preventDefault();
    if (!validEmail(email)) { setPwdError('Please enter a valid email address.'); return; }
    if (!password) { setPwdError('Please enter your password.'); return; }
    setLoading(true);
    setPwdError('');
    const r = await Voya.api('/api/login-password', { method: 'POST', body: { email: email.trim(), password } });
    setLoading(false);
    if (r.ok) finishLogin(r.data, 'login');
    else setPwdError(r.error);
  };

  /* Signup: create account with password */
  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) { setPwdError('Please enter your name.'); return; }
    if (!validEmail(email)) { setPwdError('Please enter a valid email address.'); return; }
    if (password.length < 8) { setPwdError('Password must be at least 8 characters.'); return; }
    if (password !== confirmPwd) { setPwdError('Passwords do not match.'); return; }
    setLoading(true);
    setPwdError('');
    const r = await Voya.api('/api/signup', { method: 'POST', body: { name: name.trim(), email: email.trim(), password } });
    setLoading(false);
    if (r.ok) finishLogin(r.data, 'signup');
    else setPwdError(r.error);
  };

  /* OTP verify button */
  const handleVerifySubmit = (e) => {
    e.preventDefault();
    doVerify(otp.join(''));
  };

  /* Resend code */
  const handleResend = async () => {
    if (resend > 0) return;
    setOtp(['','','','','','']);
    setOtpError('');
    const sendError = await doSendOTP();
    if (sendError) { setOtpError(sendError); return; }
    setResend(30);
    clearInterval(cooldownRef.current);
    cooldownRef.current = setInterval(() => {
      setResend(prev => {
        if (prev <= 1) { clearInterval(cooldownRef.current); return 0; }
        return prev - 1;
      });
    }, 1000);
  };

  /* ── Success screen ──────────────────────────────────────── */
  if (step === 'success') {
    return (
      <div className="screen-enter" style={{ width:'100%', maxWidth:420, textAlign:'center' }}>
        <div className="success-icon" style={{
          width:84, height:84, borderRadius:'50%',
          background:'linear-gradient(135deg, #2FA56A 0%, #1a8a53 100%)',
          display:'flex', alignItems:'center', justifyContent:'center',
          margin:'0 auto 28px',
          boxShadow:'0 14px 36px rgba(47,165,106,0.3)',
        }}>
          {Icon.checkLarge}
        </div>
        <div className="success-copy">
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:32, fontWeight:700, color:'var(--voya-navy)', letterSpacing:'-0.022em', margin:'0 0 12px' }}>
            {otpContext === 'signup' ? "You're all set!" : 'Welcome back!'}
          </h2>
          <p style={{ fontFamily:'var(--font-body)', fontSize:16, color:'var(--fg-2)', margin:'0 0 36px', lineHeight:1.55 }}>
            {otpContext === 'signup'
              ? "Your account is ready. Let's start planning."
              : 'Your next adventure awaits.'}
          </p>
          <CTAButton fullWidth={false} onClick={() => { window.location.replace(Voya.nextFromQuery()); }}>
            Go to Dashboard &nbsp;{Icon.arrow}
          </CTAButton>
        </div>
      </div>
    );
  }

  /* ── OTP screen ─────────────────────────────────────────── */
  if (step === 'otp') {
    const allFilled = otp.every(d => d !== '');
    return (
      <div className="screen-enter" style={{ width:'100%', maxWidth:420 }}>
        <div style={{
          width:60, height:60, borderRadius:'var(--radius-lg)',
          background:'rgba(55,138,221,0.1)',
          display:'flex', alignItems:'center', justifyContent:'center',
          marginBottom:24,
        }}>
          {Icon.mailLarge}
        </div>

        <div style={{ marginBottom:32 }}>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:34, fontWeight:700, color:'var(--voya-navy)', lineHeight:1.08, letterSpacing:'-0.022em', margin:'0 0 10px' }}>
            Check your email
          </h1>
          <p style={{ fontFamily:'var(--font-body)', fontSize:15, color:'var(--fg-2)', margin:0, lineHeight:1.55 }}>
            We've sent a sign-in link to{' '}
            <span style={{ color:'var(--fg-1)', fontWeight:600 }}>{email}</span>.
            Open it on this device to finish signing in.
          </p>
        </div>

        <div style={{ background:'var(--voya-cream-100)', borderRadius:'var(--radius-md)', padding:'14px 16px', fontFamily:'var(--font-body)', fontSize:13.5, color:'var(--fg-2)', lineHeight:1.55 }}>
          The link expires shortly and works once. Can't find it? Check your spam folder.
        </div>
        {otpError && (
          <p style={{ fontFamily:'var(--font-body)', fontSize:13, color:'#ef4444', textAlign:'center', margin:'14px 0 0', lineHeight:1.45 }}>
            {otpError}
          </p>
        )}

        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:6, marginTop:22 }}>
          <button onClick={handleResend} disabled={resend > 0} style={{
            background:'none', border:'none', padding:0,
            fontFamily:'var(--font-body)', fontSize:14, fontWeight:500,
            color: resend > 0 ? 'var(--fg-muted)' : 'var(--fg-link)',
            cursor: resend > 0 ? 'default' : 'pointer',
            transition:'color 140ms',
          }}>
            {resend > 0 ? `Resend in ${resend}s` : 'Resend link'}
          </button>
          <span style={{ color:'var(--border-default)', fontSize:18, lineHeight:1 }}>·</span>
          <button onClick={() => { setStep('entry'); setOtp(['','','','','','']); setOtpError(''); }} style={{
            background:'none', border:'none', padding:0,
            fontFamily:'var(--font-body)', fontSize:14, fontWeight:500,
            color:'var(--fg-link)', cursor:'pointer', transition:'color 140ms',
          }}>
            Change Email
          </button>
        </div>
      </div>
    );
  }

  /* ── No-account screen ──────────────────────────────────── */
  if (step === 'no-account') {
    return (
      <div className="screen-enter" style={{ width:'100%', maxWidth:420 }}>
        <button onClick={() => setStep('entry')} style={{
          display:'flex', alignItems:'center', gap:6, background:'none', border:'none',
          padding:'0 0 22px', fontFamily:'var(--font-body)', fontSize:14, fontWeight:500,
          color:'var(--fg-2)', cursor:'pointer', transition:'color 140ms',
        }}
          onMouseEnter={e => e.currentTarget.style.color='var(--fg-1)'}
          onMouseLeave={e => e.currentTarget.style.color='var(--fg-2)'}
        >
          ← Back
        </button>

        <div style={{
          width:60, height:60, borderRadius:'var(--radius-lg)',
          background:'rgba(239,159,39,0.12)',
          display:'flex', alignItems:'center', justifyContent:'center',
          marginBottom:24,
        }}>
          {Icon.alert}
        </div>

        <div style={{ marginBottom:28 }}>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:30, fontWeight:700, color:'var(--voya-navy)', lineHeight:1.1, letterSpacing:'-0.022em', margin:'0 0 10px' }}>
            No account found
          </h1>
          <p style={{ fontFamily:'var(--font-body)', fontSize:15, color:'var(--fg-2)', margin:0, lineHeight:1.55 }}>
            We couldn't find an account for{' '}
            <span style={{ color:'var(--fg-1)', fontWeight:600 }}>{email}</span>.
            {' '}Ready to start your journey?
          </p>
        </div>

        <CTAButton onClick={() => setMode('signup')}>
          Create Account &nbsp;{Icon.arrow}
        </CTAButton>

        <p style={{ fontFamily:'var(--font-body)', fontSize:14, color:'var(--fg-muted)', textAlign:'center', marginTop:16, lineHeight:1.5 }}>
          Have a different email?{' '}
          <button onClick={() => setStep('entry')} style={{ background:'none', border:'none', padding:0, fontFamily:'var(--font-body)', fontSize:14, fontWeight:600, color:'var(--fg-link)', cursor:'pointer' }}>
            Try again
          </button>
        </p>
      </div>
    );
  }

  /* ── Entry screen (login / signup) ─────────────────────── */
  return (
    <div style={{ width:'100%', maxWidth:420 }}>
      {/* Mode toggle */}
      <div style={{ display:'inline-flex', padding:4, background:'var(--voya-cream-100)', borderRadius:'var(--radius-pill)', gap:2, marginBottom:32 }}>
        {[['login','Log in'],['signup','Sign up']].map(([m, label]) => (
          <button key={m} onClick={() => setMode(m)} style={{
            padding:'9px 22px', borderRadius:'var(--radius-pill)', border:'none',
            fontFamily:'var(--font-display)', fontWeight:700, fontSize:14,
            cursor:'pointer', transition:'all 220ms cubic-bezier(0.2,0.8,0.2,1)',
            background: mode === m ? '#fff' : 'transparent',
            color:      mode === m ? 'var(--voya-navy)' : 'var(--fg-3)',
            boxShadow:  mode === m ? 'var(--shadow-sm)' : 'none',
          }}>
            {label}
          </button>
        ))}
      </div>

      {/* Heading */}
      <div style={{ marginBottom:28 }}>
        <h1 style={{ fontFamily:'var(--font-display)', fontSize:34, fontWeight:700, color:'var(--voya-navy)', lineHeight:1.08, letterSpacing:'-0.022em', margin:'0 0 8px' }}>
          {isLogin ? 'Welcome back' : 'Create your account'}
        </h1>
        <p style={{ fontFamily:'var(--font-body)', fontSize:15, color:'var(--fg-2)', margin:0 }}>
          {isLogin
            ? (useOtp ? 'Enter your email and we\'ll send you a sign-in link.' : 'Sign in with your email and password.')
            : 'Start planning your next adventure.'}
        </p>
      </div>

      {/* Fields */}
      <form onSubmit={isLogin ? (useOtp ? handleLoginContinue : handleLoginPassword) : handleSignupSubmit} style={{ display:'flex', flexDirection:'column', gap:16 }}>
        {!isLogin && (
          <Field label="Full name" placeholder="Alex Torres" value={name} onChange={setName} leadIcon={Icon.person}/>
        )}
        <Field label="Email address" type="email" placeholder="you@example.com" value={email} onChange={setEmail} leadIcon={Icon.mail}/>
        {!useOtp && (
          <Field label="Password" type="password"
            placeholder={isLogin ? 'Enter your password' : 'Create a password (min. 8 characters)'}
            value={password} onChange={v => { setPassword(v); setPwdError(''); }} leadIcon={Icon.lock}/>
        )}
        {!isLogin && !useOtp && (
          <Field label="Confirm password" type="password" placeholder="Re-enter your password"
            value={confirmPwd} onChange={v => { setConfirmPwd(v); setPwdError(''); }} leadIcon={Icon.lock}/>
        )}
        {pwdError && (
          <p style={{ margin:0, fontFamily:'var(--font-body)', fontSize:13, color:'#ef4444', lineHeight:1.45 }}>{pwdError}</p>
        )}
        <div style={{ marginTop:4 }}>
          <CTAButton type="submit" loading={loading}>
            {isLogin
              ? (useOtp ? <>Continue &nbsp;{Icon.arrow}</> : <>Sign in &nbsp;{Icon.arrow}</>)
              : <>Create Account &nbsp;{Icon.arrow}</>}
          </CTAButton>
        </div>
      </form>
      {isLogin && (
        <p style={{ fontFamily:'var(--font-body)', fontSize:13, color:'var(--fg-muted)', textAlign:'center', marginTop:14 }}>
          <button onClick={() => { setUseOtp(u => !u); setPwdError(''); setPassword(''); }}
            style={{ background:'none', border:'none', padding:0, fontFamily:'var(--font-body)', fontSize:13, fontWeight:600, color:'var(--fg-link)', cursor:'pointer' }}>
            {useOtp ? 'Sign in with password instead' : 'Email me a sign-in link instead'}
          </button>
        </p>
      )}

      {/* Divider */}
      <div style={{ display:'flex', alignItems:'center', gap:14, margin:'24px 0' }}>
        <div style={{ flex:1, height:1, background:'var(--border-soft)' }}/>
        <span style={{ fontFamily:'var(--font-body)', fontSize:13, color:'var(--fg-muted)', whiteSpace:'nowrap' }}>or continue with</span>
        <div style={{ flex:1, height:1, background:'var(--border-soft)' }}/>
      </div>

      {/* Social */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:12 }}>
        {[
          { label: 'Continue with Google', icon: <GoogleLogo/>, onClick: () => { Voya.rememberNext(); window.location.href = '/auth/google'; } },
        ].map(({ label, icon, onClick }) => (
          <button key={label} onClick={onClick || undefined} style={{
            display:'flex', alignItems:'center', justifyContent:'center', gap:9,
            padding:'12px', borderRadius:'var(--radius-pill)',
            border:'1.5px solid var(--border-default)', background:'#fff',
            fontFamily:'var(--font-body)', fontWeight:600, fontSize:14, color:'var(--fg-1)',
            cursor:'pointer', boxShadow:'var(--shadow-xs)',
            transition:'all 140ms cubic-bezier(0.2,0.8,0.2,1)',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='var(--border-strong)'; e.currentTarget.style.boxShadow='var(--shadow-sm)'; e.currentTarget.style.transform='translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border-default)'; e.currentTarget.style.boxShadow='var(--shadow-xs)'; e.currentTarget.style.transform=''; }}
          >
            {icon}{label}
          </button>
        ))}
      </div>

      {/* Footer copy */}
      <p style={{ fontFamily:'var(--font-body)', fontSize:13, color:'var(--fg-muted)', textAlign:'center', marginTop:24, lineHeight:1.6 }}>
        {isLogin ? (
          <>Don't have an account?{' '}<button onClick={() => setMode('signup')} style={{ background:'none', border:'none', padding:0, fontFamily:'var(--font-body)', fontSize:13, fontWeight:600, color:'var(--fg-link)', cursor:'pointer' }}>Sign up free →</button></>
        ) : (
          <>Already have an account?{' '}<button onClick={() => setMode('login')} style={{ background:'none', border:'none', padding:0, fontFamily:'var(--font-body)', fontSize:13, fontWeight:600, color:'var(--fg-link)', cursor:'pointer' }}>Log in →</button></>
        )}
      </p>
    </div>
  );
}

/* ── Split layout ───────────────────────────────────────────── */
function SplitLayout({ panelTheme, mode, setMode }) {
  return (
    <div style={{ display:'flex', minHeight:'100vh', width:'100%' }}>
      <div className="brand-panel-side" style={{ flex:'0 0 42%' }}>
        <BrandPanel theme={panelTheme}/>
      </div>
      <div className="form-panel" style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'48px 64px', background:'var(--bg-surface)', overflowY:'auto' }}>
        {/* Mobile logo */}
        <div className="mobile-logo" style={{ display:'none', alignItems:'center', marginBottom:28 }}>
          <img src="/shared/assets/voya-logo-light.png" alt="Voya" style={{ height:30 }}/>
        </div>
        <AuthForm mode={mode} setMode={setMode}/>
        <a href="/" style={{ marginTop:32, fontFamily:'var(--font-body)', fontSize:13, color:'var(--fg-muted)', textDecoration:'none', display:'flex', alignItems:'center', gap:4 }}
          onMouseEnter={e => e.currentTarget.style.color='var(--fg-2)'}
          onMouseLeave={e => e.currentTarget.style.color='var(--fg-muted)'}
        >
          ← Back to Voya
        </a>
      </div>
    </div>
  );
}

/* ── Centered (modal) layout ────────────────────────────────── */
function CenteredLayout({ mode, setMode }) {
  return (
    <div style={{ minHeight:'100vh', background:'var(--bg-page)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'48px 24px', position:'relative', overflow:'hidden' }}>
      <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none' }} viewBox="0 0 1440 900" fill="none" preserveAspectRatio="xMidYMid slice">
        <path d="M 80 120 C 380 280, 860 180, 1060 380 S 1260 560, 1380 480" stroke="rgba(55,138,221,0.13)" strokeWidth="2" strokeDasharray="5 10" strokeLinecap="round" fill="none"/>
        <path d="M 60 700 C 300 580, 640 720, 900 620 S 1140 780, 1360 700" stroke="rgba(55,138,221,0.08)" strokeWidth="2" strokeDasharray="5 10" strokeLinecap="round" fill="none"/>
        <circle cx="1060" cy="380" r="8"  fill="rgba(239,159,39,0.45)"/>
        <circle cx="1060" cy="380" r="3.5" fill="rgba(239,159,39,0.8)"/>
        <circle cx="300"  cy="620" r="5"  fill="rgba(55,138,221,0.2)"/>
      </svg>
      <img src="/shared/assets/voya-logo-light.png" alt="Voya" style={{ height:34, marginBottom:36, position:'relative' }}/>
      <div style={{ background:'#fff', borderRadius:'var(--radius-2xl)', padding:'48px', boxShadow:'var(--shadow-lg)', width:'100%', maxWidth:468, position:'relative' }}>
        <AuthForm mode={mode} setMode={setMode}/>
      </div>
      <a href="/" style={{ marginTop:28, fontFamily:'var(--font-body)', fontSize:13, color:'var(--fg-muted)', textDecoration:'none' }}
        onMouseEnter={e => e.currentTarget.style.color='var(--fg-2)'}
        onMouseLeave={e => e.currentTarget.style.color='var(--fg-muted)'}
      >
        ← Back to Voya
      </a>
    </div>
  );
}

/* ── App ────────────────────────────────────────────────────── */
const LAYOUT = { layout: 'split', panelTheme: 'navy' };

function App() {
  const t = LAYOUT;
  const [mode, setMode] = useState(() => {
    const p = new URLSearchParams(window.location.search);
    return p.get('mode') === 'signup' ? 'signup' : 'login';
  });

  return (
    <>
      {t.layout === 'split'
        ? <SplitLayout panelTheme={t.panelTheme} mode={mode} setMode={setMode}/>
        : <CenteredLayout mode={mode} setMode={setMode}/>
      }
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
