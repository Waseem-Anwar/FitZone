import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Dumbbell,
  HeartPulse,
  Users,
  ShieldCheck,
  Clock,
  Send,
  Trash2,
  CheckCircle,
  Plus,
  Pencil,
  X,
} from "lucide-react";
import api from "./api";
import { CONTACT } from "./config";
import { useAuth } from "./context/AuthContext";
import { SectionTitle, Notice, Loader } from "./components";
const money = (n) => `Rs. ${Number(n || 0).toLocaleString("en-PK")}`;
function useFetch(path, key) {
  const [data, setData] = useState([]),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    api
      .get(path)
      .then((r) => setData(r.data[key] || []))
      .catch(() => setData([]))
      .finally(() => setLoading(false));
  }, [path, key]);
  return { data, loading };
}
function PlanCards() {
  const { data: plans, loading } = useFetch("/memberships", "memberships");
  return (
    <div className="plan-grid">
      {loading ? (
        <Loader />
      ) : (
        plans.map((p) => (
          <article
            className={`plan-card ${p.popular ? "popular" : ""}`}
            key={p._id}
          >
            {p.popular && <span className="popular-tag">MOST POPULAR</span>}
            <h3>{p.name}</h3>
            <div className="price">
              {money(p.price)}
              <small>/ month</small>
            </div>
            <ul>
              {p.features.map((f) => (
                <li key={f}>
                  <Check size={16} />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              className={`btn ${p.popular ? "" : "btn-outline"}`}
              to="/register"
            >
              Get Started <ArrowRight size={16} />
            </Link>
          </article>
        ))
      )}
    </div>
  );
}
function TrainerCards() {
  const { data, loading } = useFetch("/trainers", "trainers");
  return (
    <div className="trainer-grid">
      {loading ? (
        <Loader />
      ) : (
        data.map((t) => (
          <article className="trainer-card" key={t._id}>
            <img src={ t.image ||
                "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600"
              }alt={t.name}/>
            <div>
              <h3>{t.name}</h3>
              <b>{t.specialty}</b>
              <p>{t.experience} experience</p>
              <small>{t.description}</small>
            </div>
          </article>
        ))
      )}
    </div>
  );
}
export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-shade" />
        <div className="container hero-content">
          <span className="eyebrow">WELCOME TO FITZONE</span>
          <h1>
            BUILD YOUR
            <br />
            <em>BEST VERSION</em>
          </h1>
          <h2>Train Hard. Stay Strong.</h2>
          <p>
            Push your limits. Build better habits. Become stronger every day.
          </p>
          <div className="hero-actions">
            <Link className="btn" to="/register">
              Join Now <ArrowRight />
            </Link>
            <Link className="btn btn-outline" to="/programs">
              Explore Programs
            </Link>
          </div>
          <div className="hero-stats">
            <div>
              <strong>10K+</strong>
              <small>Happy Members</small>
            </div>
            <div>
              <strong>50+</strong>
              <small>Expert Trainers</small>
            </div>
            <div>
              <strong>4.9</strong>
              <small>Member Rating</small>
            </div>
          </div>
        </div>
      </section>
      <section className="section container">
        <SectionTitle
          title="WHY CHOOSE"
          accent="FITZONE"
          sub="More than a gym — it's a lifestyle."
        />
        <div className="feature-grid">
          {[
            [
              "Modern Equipment",
              "Train with quality equipment designed for performance.",
              Dumbbell,
            ],
            [
              "Expert Trainers",
              "Get guidance from coaches who care about your progress.",
              Users,
            ],
            [
              "Healthy Lifestyle",
              "Build strength, confidence and sustainable habits.",
              HeartPulse,
            ],
          ].map(([t, d, I]) => (
            <article className="feature-card" key={t}>
              <I />
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section section-dark">
        <div className="container">
          <SectionTitle
            title="MEMBERSHIP"
            accent="PLANS"
            sub="Choose the perfect plan for your fitness journey."
          />
          <PlanCards />
        </div>
      </section>
      <section className="section container">
        <SectionTitle
          title="OUR PROFESSIONAL"
          accent="TRAINERS"
          sub="Get coached by the best in the industry."
        />
        <TrainerCards />
        <div className="center">
          <Link className="btn btn-outline" to="/trainers">
            Meet All Trainers <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="cta">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
            <h2>
              READY TO <em>GET STRONGER?</em>
            </h2>
            <p>Take the first step. Your future self will thank you.</p>
          </div>
          <Link className="btn" to="/membership">
            Explore Membership <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
export function About() {
  return (
    <PageHero
      title="ABOUT"
      accent="FITZONE"
      sub="A place to train with purpose, grow with confidence and feel stronger."
      body={
        <div className="about-grid">
          <div>
            <h2>TRAIN. TRANSFORM. THRIVE.</h2>
            <p>
              FitZone brings together supportive coaching, purposeful programs
              and quality training spaces to help every member move forward.
            </p>
            <p>
              Whether you are starting out or chasing a new personal best, our
              focus is progress that lasts.
            </p>
          </div>
          <div className="about-stat">
            <strong>01</strong>
            <span>One goal: your progress.</span>
          </div>
        </div>
      }
    />
  );
}
export function Programs() {
  const items = [
    [
      "Strength Training",
      "Build strength with progressive resistance and coached technique.",
    ],
    [
      "Weight Management",
      "Create sustainable routines combining movement and consistency.",
    ],
    ["Cardio Fitness", "Improve stamina with structured cardio sessions."],
    [
      "Group Classes",
      "Stay motivated and train together in energetic sessions.",
    ],
    ["Mobility & Yoga", "Improve balance, flexibility and recovery."],
    ["Personal Training", "One-to-one coaching aligned with your goals."],
  ];
  return (
    <PageHero
      title="FITNESS"
      accent="PROGRAMS"
      sub="Find the training style that moves you forward."
      body={
        <div className="feature-grid">
          {items.map(([t, d]) => (
            <article className="feature-card" key={t}>
              <Dumbbell />
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      }
    />
  );
}
export function Trainers() {
  return (
    <PageHero
      title="OUR"
      accent="TRAINERS"
      sub="Meet the people who help turn effort into progress."
      body={<TrainerCards />}
    />
  );
}
export function Membership() {
  return (
    <PageHero
      title="MEMBERSHIP"
      accent="PLANS"
      sub="Straightforward options for every stage of your fitness journey."
      body={<PlanCards />}
    />
  );
}
function PageHero({ title, accent, sub, body }) {
  return (
    <section className="page-section container">
      <SectionTitle title={title} accent={accent} sub={sub} />
      {body}
    </section>
  );
}
export function Contact() {
  const [form, setForm] = useState({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    }),
    [msg, setMsg] = useState(""),
    [busy, setBusy] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try {
      const r = await api.post("/contact", form);
      setMsg(r.data.message);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (e) {
      setMsg(
        e.response?.data?.message ||
          "Could not send message. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="page-section container">
      <SectionTitle
        title="GET IN"
        accent="TOUCH"
        sub="Have questions? We're here to help."
      />
      <div className="contact-grid">
        <div className="contact-info">
          <h3>Let's talk fitness.</h3>
          <p>
            <b>Email</b>
            <br />
            {CONTACT.email}
          </p>
          <p>
            <b>Phone</b>
            <br />
            {CONTACT.phone}
          </p>
          <p>
            <b>Address</b>
            <br />
            {CONTACT.address}
          </p>
        </div>
        <form className="form-card" onSubmit={submit}>
          <Notice message={msg} />
          <div className="form-row">
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={change}
              required
            />
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={change}
              required
            />
          </div>
          <input
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={change}
          />
          <input
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={change}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message..."
            rows="5"
            value={form.message}
            onChange={change}
            required
          />
          <button className="btn" disabled={busy}>
            {busy ? "Sending..." : "Send Message"} <Send size={16} />
          </button>
        </form>
      </div>
    </section>
  );
}
export function Login() {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const { login } = useAuth(),
    nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const u = await login(email, password);
      nav(u.role === "admin" ? "/admin" : "/dashboard");
    } catch (e) {
      setError(e.response?.data?.message || "Login failed.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <AuthPage
      title="WELCOME"
      accent="BACK"
      sub="Login to your FitZone account."
      error={error}
      onSubmit={submit}
      busy={busy}
    >
      <input
        type="email"
        placeholder="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <p className="muted"></p>
    </AuthPage>
  );
}
export function Register() {
  const [form, setForm] = useState({
      name: "",
      email: "",
      phone: "",
      password: "",
    }),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const { register } = useAuth(),
    nav = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await register(form);
      nav("/dashboard");
    } catch (e) {
      setError(e.response?.data?.message || "Registration failed.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <AuthPage
      title="JOIN"
      accent="FITZONE"
      sub="Create your account and start your journey."
      error={error}
      onSubmit={submit}
      busy={busy}
    >
      <input
        name="name"
        placeholder="Full name"
        value={form.name}
        onChange={change}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email address"
        value={form.email}
        onChange={change}
        required
      />
      <input
        name="phone"
        placeholder="Phone number"
        value={form.phone}
        onChange={change}
      />
      <input
        name="password"
        type="password"
        minLength="8"
        placeholder="Password (min 8 characters)"
        value={form.password}
        onChange={change}
        required
      />
    </AuthPage>
  );
}
function AuthPage({ title, accent, sub, error, onSubmit, busy, children }) {
  return (
    <section className="auth-wrap">
      <form className="auth-card" onSubmit={onSubmit}>
        <SectionTitle title={title} accent={accent} sub={sub} />
        <Notice message={error} type="error" />
        {children}
        <button className="btn" disabled={busy}>
          {busy ? "Please wait..." : "Continue"} <ArrowRight />
        </button>
        <p className="muted">
          {title === "WELCOME" ? "New to FitZone? " : "Already a member? "}
          <Link to={title === "WELCOME" ? "/register" : "/login"}>
            {title === "WELCOME" ? "Create account" : "Login"}
          </Link>
        </p>
      </form>
    </section>
  );
}
export function Dashboard() {
  const { user } = useAuth();
  const { data: bookings, loading } = useFetch("/bookings/mine", "bookings");
  return (
    <section className="page-section container">
      <SectionTitle
        title="MY"
        accent="DASHBOARD"
        sub={`Welcome back, ${user?.name || "Member"}. Keep moving forward.`}
      />
      <div className="dash-grid">
        <div className="dash-card">
          <span>Membership Requests</span>
          <strong>{bookings.length}</strong>
        </div>
        <div className="dash-card">
          <span>Approved Memberships</span>
          <strong>
            {bookings.filter((b) => b.status === "approved").length}
          </strong>
        </div>
        <div className="dash-card">
          <span>Pending Requests</span>
          <strong>
            {bookings.filter((b) => b.status === "pending").length}
          </strong>
        </div>
      </div>
      <div className="panel">
        <div className="panel-head">
          <h3>My Membership History</h3>
          <Link to="/membership" className="btn btn-small">
            Browse Plans
          </Link>
        </div>
        {loading ? (
          <Loader />
        ) : bookings.length ? (
          bookings.map((b) => (
            <div className="list-row" key={b._id}>
              <div>
                <b>{b.membership?.name || "Membership"}</b>
                <small>{new Date(b.createdAt).toLocaleDateString()}</small>
              </div>
              <span className={`status ${b.status}`}>{b.status}</span>
            </div>
          ))
        ) : (
          <p className="muted">
            No membership requests yet. Browse plans to get started.
          </p>
        )}
        <Link to="/profile" className="text-link">
          Manage profile →
        </Link>
      </div>
    </section>
  );
}
export function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
      name: user?.name || "",
      phone: user?.phone || "",
    }),
    [msg, setMsg] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    try {
      const r = await api.put("/users/me", form);
      setUser(r.data.user);
      setMsg("Profile updated successfully.");
    } catch (e) {
      setMsg(e.response?.data?.message || "Update failed.");
    }
  };
  return (
    <section className="page-section container">
      <SectionTitle title="MY" accent="PROFILE" />
      <form className="form-card narrow" onSubmit={submit}>
        <Notice message={msg} />
        <label>Full Name</label>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <label>Email (cannot be changed here)</label>
        <input value={user?.email || ""} disabled />
        <label>Phone</label>
        <input
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <button className="btn">Save Profile</button>
      </form>
    </section>
  );
}
export function Admin() {
  const [tab, setTab] = useState("overview"),
    [stats, setStats] = useState(null),
    [rows, setRows] = useState([]),
    [msg, setMsg] = useState(""),
    [editing, setEditing] = useState(null),
    [form, setForm] = useState({});
  const load = async () => {
    try {
      if (tab === "overview") {
        const r = await api.get("/admin/stats");
        setStats(r.data.stats);
      } else {
        const map = {
          users: "/users",
          trainers: "/trainers/admin/all",
          memberships: "/memberships/admin/all",
          bookings: "/bookings",
          contacts: "/contact",
        };
        const r = await api.get(map[tab]);
        setRows(r.data[tab] || []);
      }
    } catch (e) {
      setMsg(e.response?.data?.message || "Could not load records.");
    }
  };
  useEffect(() => {
    load();
  }, [tab]);
  const tabs = [
    "overview",
    "users",
    "trainers",
    "memberships",
    "bookings",
    "contacts",
  ];
  const save = async (e) => {
    e.preventDefault();
    try {
      const endpoint = tab === "trainers" ? "/trainers" : "/memberships";
      const payload = { ...form };
      if (typeof payload.features === "string")
        payload.features = payload.features
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean);
      if (editing && editing !== "new")
        await api.put(`${endpoint}/${editing}`, payload);
      else await api.post(endpoint, payload);
      setEditing(null);
      setForm({});
      setMsg("Saved successfully.");
      load();
    } catch (e) {
      setMsg(e.response?.data?.message || "Save failed.");
    }
  };
  const del = async (id) => {
    if (!confirm("Delete this record?")) return;
    const ep = {
      users: "/users",
      trainers: "/trainers",
      memberships: "/memberships",
      contacts: "/contact",
    }[tab];
    try {
      await api.delete(`${ep}/${id}`);
      load();
    } catch (e) {
      setMsg(e.response?.data?.message || "Delete failed.");
    }
  };
  const status = async (id, value) => {
    try {
      await api.patch(`/bookings/${id}/status`, { status: value });
      load();
    } catch (e) {
      setMsg(e.response?.data?.message || "Update failed.");
    }
  };
  return (
    <section className="page-section container admin-page">
      <SectionTitle
        title="ADMIN"
        accent="CONTROL CENTER"
        sub="Manage your FitZone gym operations."
      />
      <div className="admin-layout">
        <aside className="admin-tabs">
          {tabs.map((t) => (
            <button
              className={tab === t ? "active" : ""}
              key={t}
              onClick={() => {
                setTab(t);
                setMsg("");
              }}
            >
              {t[0].toUpperCase() + t.slice(1)}
            </button>
          ))}
        </aside>
        <div className="admin-content">
          <Notice message={msg} />
          {tab === "overview" ? (
            <>
              {stats ? (
                <div className="dash-grid">
                  {Object.entries(stats).map(([k, v]) => (
                    <div className="dash-card" key={k}>
                      <span>{k.replace(/([A-Z])/g, " $1")}</span>
                      <strong>{Number(v).toLocaleString()}</strong>
                    </div>
                  ))}
                </div>
              ) : (
                <Loader />
              )}
              <p className="muted">
                Revenue counts only payment records explicitly marked paid.
                FitZone does not process online payments.
              </p>
            </>
          ) : (
            <>
              <div className="panel-head">
                <h3>{tab[0].toUpperCase() + tab.slice(1)}</h3>
                {["trainers", "memberships"].includes(tab) && (
                  <button
                    className="btn btn-small"
                    onClick={() => {
                      setEditing("new");
                      setForm({});
                    }}
                  >
                    {" "}
                    <Plus size={15} /> Add New
                  </button>
                )}
              </div>
              {editing !== null &&
                ["trainers", "memberships"].includes(tab) && (
                  <form className="form-card admin-form" onSubmit={save}>
                    {(tab === "trainers"
                      ? [
                          "name",
                          "specialty",
                          "experience",
                          "email",
                          "phone",
                          "image",
                          "description",
                        ]
                      : [
                          "name",
                          "price",
                          "durationMonths",
                          "features",
                          "description",
                        ]
                    ).map((k) => (
                      <label key={k}>
                        {k}
                        <input
                          value={form[k] ?? ""}
                          onChange={(e) =>
                            setForm({ ...form, [k]: e.target.value })
                          }
                          required={[
                            "name",
                            "specialty",
                            "experience",
                            "price",
                          ].includes(k)}
                        />
                      </label>
                    ))}
                    <button className="btn">Save</button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => setEditing(null)}
                    >
                      Cancel
                    </button>
                  </form>
                )}
              {rows.map((r) => (
                <div className="list-row" key={r._id}>
                  <div>
                    <b>
                      {r.name ||
                        r.user?.name ||
                        r.subject ||
                        r.membership?.name ||
                        "Record"}
                    </b>
                    <small>
                      {r.email ||
                        r.user?.email ||
                        r.specialty ||
                        r.status ||
                        r.message?.slice(0, 70) ||
                        ""}
                    </small>
                  </div>
                  <div className="row-actions">
                    {tab === "bookings" ? (
                      <>
                        <span className={`status ${r.status}`}>{r.status}</span>
                        {r.status === "pending" && (
                          <>
                            <button onClick={() => status(r._id, "approved")}>
                              Approve
                            </button>
                            <button onClick={() => status(r._id, "rejected")}>
                              Reject
                            </button>
                          </>
                        )}
                      </>
                    ) : tab === "contacts" ? (
                      <>
                        <button
                          onClick={() =>
                            api.patch(`/contact/${r._id}/read`).then(load)
                          }
                        >
                          Mark read
                        </button>
                        <button onClick={() => del(r._id)}>
                          <Trash2 size={15} />
                        </button>
                      </>
                    ) : tab === "users" ? (
                      <>
                        <span>{r.role}</span>
                        <button
                          onClick={() =>
                            api
                              .patch(`/users/${r._id}/status`, {
                                isActive: !r.isActive,
                              })
                              .then(load)
                          }
                        >
                          {r.isActive ? "Disable" : "Enable"}
                        </button>
                        <button onClick={() => del(r._id)}>
                          <Trash2 size={15} />
                        </button>
                      </>
                    ) : ["trainers", "memberships"].includes(tab) ? (
                      <>
                        <button
                          onClick={() => {
                            setEditing(r._id);
                            setForm({
                              ...r,
                              features: r.features?.join(", ") || "",
                            });
                          }}
                        >
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => del(r._id)}>
                          <Trash2 size={15} />
                        </button>
                      </>
                    ) : null}
                  </div>
                </div>
              ))}
              {!rows.length && <p className="muted">No records found.</p>}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
