import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import clubPhoto from "./assets/db-cp.jpg";
import clubLogoNk from "./assets/db-logonk.png";

type SectionId = "intro" | "news" | "schedule" | "gallery";
type PageView = "home" | "about" | "rule" | "apply" | "login" | "member";
type MemberTab = "schedule" | "notice" | "roster";

interface MemberRecord {
  id: string;
  generation: string;
  name: string;
  position: string;
  status: "재학" | "군휴학" | "휴학 / 4학년";
  role: string;
  age: string;
  photoUrl: string;
}

interface NoticeItem {
  id: string;
  title: string;
  author: string;
  date: string;
  content: string;
  pinned?: boolean;
}

interface OfficialScheduleItem {
  id: string;
  date: string;
  title: string;
  place: string;
  category: string;
  detail: string;
}

interface UserAccount {
  username: string;
  password: string;
  name: string;
  generation: string;
}

const INSTAGRAM_URL = "https://www.instagram.com/daybreak_sound/";
const YOUTUBE_URL = "https://www.youtube.com/@Chanhyeok_ss";

const UNIFIED_FONT =
  "'SUIT Variable', 'SUIT', -apple-system, BlinkMacSystemFont, sans-serif";

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "intro", label: "소개" },
  { id: "news", label: "소식" },
  { id: "schedule", label: "일정" },
  { id: "gallery", label: "사진" },
];

const CLUB_RULES = [
  {
    num: "01",
    title: "동아리 방 깨끗이 쓰기",
    sub: "쓰레기 무단투기 적발 시 단톡방에 공개처형!",
    important: false,
  },
  {
    num: "02",
    title: "단톡방 투표 참여 및 공지확인 잘 하기",
    sub: "투표 미참여시 회장과 1ㄷ1 맞짱. (야차룰)",
    important: true,
  },
  {
    num: "03",
    title: "선 / 후배 간 허물없이 지내기~",
    sub: "그렇지 않은 모습 적발 시 회식때 공개처형!",
    important: false,
  },
  {
    num: "04",
    title: "시험기간에는 동방에서 악기연주 금지.",
    sub: "발각시 1·8극장에서 혼자 공연시킴",
    important: false,
  },
  {
    num: "05",
    title: "악기연주가 끝나면 항상 제자리에 정리하기",
    sub: "악기손상 위험이 있기 때문, 돈 많으면 방치 쌉가능",
    important: false,
  },
  {
    num: "06",
    title: "동아리 모임 늦거나 결석할 경우 꼭! 알려주기",
    sub: "무단 결석 및 지각시 회식 때 늦은 시간 1초당 1잔",
    important: false,
  },
  {
    num: "07",
    title: "회식 참석 강요 절~대 없음",
    sub: "근데 사람 많을수록 재밌더라~",
    important: false,
  },
];

const INITIAL_ROSTER: MemberRecord[] = [
  // 32기
  {
    id: "32-1",
    generation: "32기",
    name: "박재용",
    position: "신디",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "26세",
    photoUrl: "",
  },
  // 33기
  {
    id: "33-1",
    generation: "33기",
    name: "문우주",
    position: "보컬",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "25세",
    photoUrl: "",
  },
  {
    id: "33-2",
    generation: "33기",
    name: "박윤수",
    position: "",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "25세",
    photoUrl: "",
  },
  {
    id: "33-3",
    generation: "33기",
    name: "손주영",
    position: "보컬",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "25세",
    photoUrl: "",
  },
  {
    id: "33-4",
    generation: "33기",
    name: "구윤지",
    position: "보컬",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "25세",
    photoUrl: "",
  },
  // 35기
  {
    id: "35-1",
    generation: "35기",
    name: "김혜윤",
    position: "기타, 베이스",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "23세",
    photoUrl: "",
  },
  {
    id: "35-2",
    generation: "35기",
    name: "임단비",
    position: "신디",
    status: "재학",
    role: "부원",
    age: "23세",
    photoUrl: "",
  },
  {
    id: "35-3",
    generation: "35기",
    name: "정회윤",
    position: "기타",
    status: "재학",
    role: "부원",
    age: "23세",
    photoUrl: "",
  },
  {
    id: "35-4",
    generation: "35기",
    name: "김태형",
    position: "기타",
    status: "재학",
    role: "부원",
    age: "23세",
    photoUrl: "",
  },
  {
    id: "35-5",
    generation: "35기",
    name: "김재범",
    position: "",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "23세",
    photoUrl: "",
  },
  {
    id: "35-6",
    generation: "35기",
    name: "오상준",
    position: "보컬",
    status: "재학",
    role: "부원",
    age: "23세",
    photoUrl: "",
  },
  {
    id: "35-7",
    generation: "35기",
    name: "정찬혁",
    position: "신디, 퍼커션",
    status: "재학",
    role: "회장",
    age: "23세",
    photoUrl: "",
  },
  {
    id: "35-8",
    generation: "35기",
    name: "정성우",
    position: "기타",
    status: "재학",
    role: "부원",
    age: "23세",
    photoUrl: "",
  },
  // 36기
  {
    id: "36-1",
    generation: "36기",
    name: "조계율",
    position: "기타",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "22세",
    photoUrl: "",
  },
  {
    id: "36-2",
    generation: "36기",
    name: "채재훈",
    position: "보컬",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "22세",
    photoUrl: "",
  },
  {
    id: "36-3",
    generation: "36기",
    name: "유지민",
    position: "",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "22세",
    photoUrl: "",
  },
  {
    id: "36-4",
    generation: "36기",
    name: "오영진",
    position: "",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "22세",
    photoUrl: "",
  },
  {
    id: "36-5",
    generation: "36기",
    name: "김다준",
    position: "",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "22세",
    photoUrl: "",
  },
  {
    id: "36-6",
    generation: "36기",
    name: "김경민",
    position: "보컬",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "22세",
    photoUrl: "",
  },
  {
    id: "36-7",
    generation: "36기",
    name: "이성우",
    position: "신디",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "22세",
    photoUrl: "",
  },
  // 37기
  {
    id: "37-1",
    generation: "37기",
    name: "오은서",
    position: "퍼커션, 보컬",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "21세",
    photoUrl: "",
  },
  {
    id: "37-2",
    generation: "37기",
    name: "이서우",
    position: "",
    status: "휴학 / 4학년",
    role: "선배 부원",
    age: "21세",
    photoUrl: "",
  },
  {
    id: "37-3",
    generation: "37기",
    name: "최민경",
    position: "기타",
    status: "재학",
    role: "부원",
    age: "21세",
    photoUrl: "",
  },
  {
    id: "37-4",
    generation: "37기",
    name: "이태영",
    position: "신디",
    status: "재학",
    role: "부원",
    age: "21세",
    photoUrl: "",
  },
  {
    id: "37-5",
    generation: "37기",
    name: "김수빈",
    position: "기타",
    status: "재학",
    role: "부원",
    age: "21세",
    photoUrl: "",
  },
  {
    id: "37-6",
    generation: "37기",
    name: "정유찬",
    position: "기타",
    status: "군휴학",
    role: "선배 부원",
    age: "21세",
    photoUrl: "",
  },
  {
    id: "37-7",
    generation: "37기",
    name: "이현우",
    position: "기타",
    status: "군휴학",
    role: "선배 부원",
    age: "21세",
    photoUrl: "",
  },
  {
    id: "37-8",
    generation: "37기",
    name: "김정민",
    position: "",
    status: "군휴학",
    role: "선배 부원",
    age: "21세",
    photoUrl: "",
  },
  {
    id: "37-9",
    generation: "37기",
    name: "박주환",
    position: "기타",
    status: "군휴학",
    role: "선배 부원",
    age: "21세",
    photoUrl: "",
  },
  {
    id: "37-10",
    generation: "37기",
    name: "정명원",
    position: "보컬",
    status: "군휴학",
    role: "선배 부원",
    age: "21세",
    photoUrl: "",
  },
  // 38기
  {
    id: "38-1",
    generation: "38기",
    name: "이주원",
    position: "보컬",
    status: "재학",
    role: "38기 기장",
    age: "20세 (07년생)",
    photoUrl: "",
  },
  {
    id: "38-2",
    generation: "38기",
    name: "이은결",
    position: "베이스",
    status: "재학",
    role: "부원",
    age: "20세 (07년생)",
    photoUrl: "",
  },
  {
    id: "38-4",
    generation: "38기",
    name: "전예슬",
    position: "기타",
    status: "재학",
    role: "부원",
    age: "20세 (07년생)",
    photoUrl: "",
  },
  {
    id: "38-5",
    generation: "38기",
    name: "오창효",
    position: "보컬",
    status: "재학",
    role: "부회장",
    age: "20세 (07년생)",
    photoUrl: "",
  },
  {
    id: "38-6",
    generation: "38기",
    name: "이재혁",
    position: "기타",
    status: "재학",
    role: "부원",
    age: "20세 (07년생)",
    photoUrl: "",
  },
  {
    id: "38-7",
    generation: "38기",
    name: "이영준",
    position: "기타",
    status: "재학",
    role: "부원",
    age: "20세 (07년생)",
    photoUrl: "",
  },
  {
    id: "38-8",
    generation: "38기",
    name: "채유진",
    position: "신디",
    status: "재학",
    role: "부원",
    age: "20세 (07년생)",
    photoUrl: "",
  },
  {
    id: "38-9",
    generation: "38기",
    name: "박준성",
    position: "기타",
    status: "재학",
    role: "부원",
    age: "21세 (06년생)",
    photoUrl: "",
  },
  {
    id: "38-10",
    generation: "38기",
    name: "오세찬",
    position: "기타",
    status: "재학",
    role: "부원",
    age: "20세 (07년생)",
    photoUrl: "",
  },
  {
    id: "38-11",
    generation: "38기",
    name: "노시진",
    position: "보컬",
    status: "재학",
    role: "부원",
    age: "20세 (07년생)",
    photoUrl: "",
  },
  {
    id: "38-3",
    generation: "38기",
    name: "문재성",
    position: "기타",
    status: "재학",
    role: "부원",
    age: "23세 (04년생)",
    photoUrl: "",
  },
  {
    id: "38-12",
    generation: "38기",
    name: "오예림",
    position: "보컬",
    status: "재학",
    role: "부원",
    age: "20세 (07년생)",
    photoUrl: "",
  },
  {
    id: "38-13",
    generation: "38기",
    name: "김나연",
    position: "보컬",
    status: "재학",
    role: "총무",
    age: "20세 (07년생)",
    photoUrl: "",
  },
];

const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: "n-1",
    title: "[필독] 2026 겨울 야유회 인원 조사 및 회비 안내",
    author: "회장 정찬혁",
    date: "2026.11.28",
    pinned: true,
    content:
      "12월 28~29일(월, 화) 진행되는 새벽소리 겨울 야유회 참석 여부를 단톡방 투표로 꼭 남겨주세요! 미참여 시 2026 새소RULE 2번 조항이 적용됩니다.",
  },
  {
    id: "n-2",
    title: "동방(4208호) 합주 예약 및 악기 정리 수칙 안내",
    author: "부회장 오창효",
    date: "2026.11.22",
    pinned: true,
    content:
      "합주 종료 후 앰프 전원 OFF, 케이블 감아두기, 스탠드 제자리 정리를 반드시 확인해 주세요. 시험기간 1주 전부터는 동방 내 악기 연주가 제한됩니다.",
  },
  {
    id: "n-3",
    title: "2027학년도 39기 신입 부원 모집 TF 안내",
    author: "총무 김나연",
    date: "2026.11.15",
    content:
      "내년 3월 신입 부원 모집 포스터 및 오디션 곡 선곡 회의를 12월 정기모임 때 함께 논의할 예정입니다. 좋은 아이디어가 있다면 언제든 제안해 주세요!",
  },
];

const INITIAL_OFFICIAL_SCHEDULES: OfficialScheduleItem[] = [
  {
    id: "s-1",
    date: "매주 목요일 18:30",
    title: "새벽소리 정기모임 & 세션별 합주",
    place: "IT융합대학 4층 4208호",
    category: "정기모임",
    detail: "주간 공지 공유 및 팀별 합주 시간 조율",
  },
  {
    id: "s-2",
    date: "2026.12.28 (월) ~ 12.29 (화)",
    title: "2026 새벽소리 겨울 야유회",
    place: "순천 (세부 숙소 단톡방 공지)",
    category: "친목 · 야유회",
    detail: "한 해를 마무리하는 전체 부원 겨울 MT & 바비큐",
  },
  {
    id: "s-3",
    date: "2027.03.10 (수)",
    title: "2027 신입 부원(39기) 모집 시작",
    place: "IT융합대학 로비 & 온라인 지원",
    category: "신입모집",
    detail: "홍보 부스 운영 및 신입 지원서 접수 오픈",
  },
];

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function RevealSection({
  id,
  children,
}: {
  id: SectionId;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      style={{
        scrollMarginTop: "96px",
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0) scale(1) rotateX(0deg)"
          : "translateY(36px) scale(0.97) rotateX(3deg)",
        transition:
          "opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
    >
      {children}
    </section>
  );
}

const inputStyle = {
  width: "100%",
  boxSizing: "border-box" as const,
  padding: "13px 15px",
  fontSize: "14px",
  color: "#1B2E68",
  backgroundColor: "#F3F7FF",
  border: "1px solid #C4D2F2",
  borderRadius: "14px",
  outline: "none",
  fontFamily: UNIFIED_FONT,
};

const labelStyle = {
  display: "block",
  fontSize: "13px",
  fontWeight: 700,
  color: "#23397A",
  marginBottom: "7px",
  fontFamily: UNIFIED_FONT,
};

export default function App() {
  const [page, setPage] = useState<PageView>("home");
  const [memberTab, setMemberTab] = useState<MemberTab>("roster");
  const [activeSection, setActiveSection] = useState<SectionId>("intro");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );

  // 회원 계정 및 로그인 상태
  const [accounts, setAccounts] = useState<UserAccount[]>(() => {
    try {
      const saved = localStorage.getItem("daybreak_accounts");
      return saved
        ? JSON.parse(saved)
        : [
            {
              username: "daybreak",
              password: "1234",
              name: "새벽소리 부원",
              generation: "38기",
            },
          ];
    } catch {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem("daybreak_current_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [signupForm, setSignupForm] = useState({
    name: "",
    generation: "38기",
    username: "",
    password: "",
  });

  // 회원 공간 데이터 (명단 / 공지 / 일정)
  const [roster, setRoster] = useState<MemberRecord[]>(INITIAL_ROSTER);
  const [selectedGen, setSelectedGen] = useState<string>("전체");
  const [rosterSearch, setRosterSearch] = useState<string>("");
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<{
    role: string;
    age: string;
    photoUrl: string;
  }>({ role: "", age: "", photoUrl: "" });

  const [notices, setNotices] = useState<NoticeItem[]>(INITIAL_NOTICES);
  const [newNotice, setNewNotice] = useState({ title: "", content: "" });

  const [officialSchedules, setOfficialSchedules] = useState<
    OfficialScheduleItem[]
  >(INITIAL_OFFICIAL_SCHEDULES);
  const [newSched, setNewSched] = useState({
    date: "",
    title: "",
    place: "",
    category: "정기모임",
    detail: "",
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [applyForm, setApplyForm] = useState({
    name: "",
    email: "",
    phone: "",
    major: "",
    studentId: "",
    motivation: "",
  });
  const [applySubmitted, setApplySubmitted] = useState(false);

  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
  });
  const [loginMessage, setLoginMessage] = useState("");

  useEffect(() => {
    if (page !== "home") return;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);

      const scrollPosition = scrollTop + window.innerHeight * 0.35;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [page]);

  const handleHeroMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: relX * 26, y: relY * 26 });
  };

  const goHome = () => {
    setPage("home");
    setApplySubmitted(false);
    setLoginMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openAbout = () => {
    setPage("about");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openRule = () => {
    setPage("rule");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openApply = () => {
    setApplySubmitted(false);
    setPage("apply");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openLogin = (mode: "login" | "signup" = "login") => {
    setLoginMessage("");
    setAuthMode(mode);
    setPage("login");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openMemberArea = (tab: MemberTab = "roster") => {
    if (!currentUser) {
      openLogin("login");
      return;
    }
    setMemberTab(tab);
    setPage("member");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("daybreak_current_user");
    setPage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: SectionId) => {
    if (page !== "home") {
      setPage("home");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    setApplySubmitted(true);
  };

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const id = loginForm.username.trim();
    const pw = loginForm.password.trim();
    if (!id || !pw) {
      setLoginMessage("아이디와 비밀번호를 모두 입력해 주세요.");
      return;
    }

    const found = accounts.find(
      (acc) => acc.username === id && acc.password === pw
    );

    if (!found) {
      setLoginMessage(
        "아이디 또는 비밀번호가 일치하지 않습니다. 처음 오셨다면 회원가입을 먼저 진행해 주세요!"
      );
      return;
    }

    setCurrentUser(found);
    localStorage.setItem("daybreak_current_user", JSON.stringify(found));
    setLoginForm({ username: "", password: "" });
    setLoginMessage("");
    setMemberTab("roster");
    setPage("member");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSignupSubmit = (e: FormEvent) => {
    e.preventDefault();
    const name = signupForm.name.trim();
    const username = signupForm.username.trim();
    const password = signupForm.password.trim();

    if (!name || !username || !password) {
      setLoginMessage("이름, 아이디, 비밀번호를 모두 입력해 주세요.");
      return;
    }

    if (accounts.some((acc) => acc.username === username)) {
      setLoginMessage("이미 사용 중인 아이디입니다. 다른 아이디를 입력해 주세요.");
      return;
    }

    const newUser: UserAccount = {
      name,
      generation: signupForm.generation,
      username,
      password,
    };

    const updatedAccounts = [...accounts, newUser];
    setAccounts(updatedAccounts);
    localStorage.setItem("daybreak_accounts", JSON.stringify(updatedAccounts));

    setCurrentUser(newUser);
    localStorage.setItem("daybreak_current_user", JSON.stringify(newUser));
    setSignupForm({ name: "", generation: "38기", username: "", password: "" });
    setLoginMessage("");
    setMemberTab("roster");
    setPage("member");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddNotice = (e: FormEvent) => {
    e.preventDefault();
    if (!newNotice.title.trim() || !newNotice.content.trim()) return;
    const today = new Date();
    const formattedDate = `${today.getFullYear()}.${String(
      today.getMonth() + 1
    ).padStart(2, "0")}.${String(today.getDate()).padStart(2, "0")}`;

    setNotices([
      {
        id: `n-${Date.now()}`,
        title: newNotice.title.trim(),
        author: currentUser
          ? `${currentUser.generation} ${currentUser.name}`
          : "임원진",
        date: formattedDate,
        content: newNotice.content.trim(),
      },
      ...notices,
    ]);
    setNewNotice({ title: "", content: "" });
  };

  const handleAddSchedule = (e: FormEvent) => {
    e.preventDefault();
    if (!newSched.date.trim() || !newSched.title.trim()) return;
    setOfficialSchedules([
      ...officialSchedules,
      {
        id: `s-${Date.now()}`,
        date: newSched.date.trim(),
        title: newSched.title.trim(),
        place: newSched.place.trim() || "IT융합대학 4208호",
        category: newSched.category,
        detail: newSched.detail.trim() || "세부 내용 추후 공지",
      },
    ]);
    setNewSched({
      date: "",
      title: "",
      place: "",
      category: "정기모임",
      detail: "",
    });
  };

  const startEditMember = (member: MemberRecord) => {
    setEditingMemberId(member.id);
    setEditDraft({
      role: member.role,
      age: member.age,
      photoUrl: member.photoUrl,
    });
  };

  const saveEditMember = (id: string) => {
    setRoster((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              role: editDraft.role.trim() || m.role,
              age: editDraft.age.trim() || m.age,
              photoUrl: editDraft.photoUrl.trim(),
            }
          : m
      )
    );
    setEditingMemberId(null);
  };

  const generations = ["전체", "32기", "33기", "35기", "36기", "37기", "38기"];

  const filteredRoster = roster.filter((member) => {
    const matchGen =
      selectedGen === "전체" || member.generation === selectedGen;
    const keyword = rosterSearch.trim().toLowerCase();
    const matchSearch =
      !keyword ||
      member.name.toLowerCase().includes(keyword) ||
      member.position.toLowerCase().includes(keyword) ||
      member.role.toLowerCase().includes(keyword) ||
      member.status.toLowerCase().includes(keyword);
    return matchGen && matchSearch;
  });

  const groupedRoster = generations
    .filter((g) => g !== "전체")
    .map((gen) => ({
      generation: gen,
      members: filteredRoster.filter((m) => m.generation === gen),
    }))
    .filter((group) => group.members.length > 0);

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #E3ECFC 0%, #D6E2FA 48%, #DEE2FB 100%)",
        color: "#1B2E68",
        fontFamily: UNIFIED_FONT,
        textAlign: "left",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      <style>{`
        *, *::before, *::after {
          font-family: ${UNIFIED_FONT};
        }

        input::placeholder,
        textarea::placeholder {
          color: #6B80B8;
        }

        @keyframes heroRise {
          0% {
            opacity: 0;
            transform: translateY(36px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes gearLaunchLeft {
          0% {
            opacity: 0;
            transform: translateY(120px) rotate(-24deg) scale(0.75);
          }
          65% {
            opacity: 1;
            transform: translateY(-10px) rotate(-8deg) scale(1.03);
          }
          100% {
            opacity: 1;
            transform: translateY(0) rotate(-10deg) scale(1);
          }
        }

        @keyframes gearLaunchRight {
          0% {
            opacity: 0;
            transform: translateY(140px) rotate(24deg) scale(0.75);
          }
          65% {
            opacity: 1;
            transform: translateY(-12px) rotate(8deg) scale(1.03);
          }
          100% {
            opacity: 1;
            transform: translateY(0) rotate(10deg) scale(1);
          }
        }

        @keyframes floatGuitar {
          0%, 100% {
            transform: translateY(0px) rotate(-10deg);
          }
          50% {
            transform: translateY(-14px) rotate(-5deg);
          }
        }

        @keyframes floatMic {
          0%, 100% {
            transform: translateY(0px) rotate(10deg);
          }
          50% {
            transform: translateY(-16px) rotate(15deg);
          }
        }

        @keyframes pulseGlow {
          0%, 100% {
            transform: scale(1);
            opacity: 0.65;
          }
          50% {
            transform: scale(1.14);
            opacity: 0.92;
          }
        }

        @keyframes soundWave {
          0%, 100% {
            transform: scaleY(0.45);
          }
          50% {
            transform: scaleY(1.25);
          }
        }

        .magic-card {
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
        }
        .magic-card:hover {
          transform: translateY(-6px) scale(1.01);
          box-shadow: 0 20px 40px rgba(27, 46, 102, 0.16);
        }

        .magic-btn {
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease, filter 0.25s ease;
        }
        .magic-btn:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 10px 22px rgba(34, 62, 145, 0.28);
          filter: brightness(1.04);
        }
      `}</style>

      {/* 상단 스크롤 진행 바 */}
      {page === "home" && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            height: "4px",
            width: `${scrollProgress}%`,
            background:
              "linear-gradient(90deg, #2563EB 0%, #3B49C8 55%, #5E3DB8 100%)",
            zIndex: 60,
            transition: "width 0.1s linear",
          }}
        />
      )}

      {/* 상단 바 */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 40,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px",
          padding: isMobile ? "10px 14px" : "12px 48px",
          backgroundColor: "rgba(227, 236, 252, 0.88)",
          backdropFilter: "blur(14px)",
          borderBottom: "1px solid #C4D2F2",
        }}
      >
        <button
          type="button"
          onClick={goHome}
          aria-label="새벽소리 홈"
          style={{
            display: "inline-flex",
            alignItems: "center",
            background: "transparent",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        >
          <img
            src={clubLogoNk}
            alt="새벽소리 로고"
            style={{
              height: isMobile ? "32px" : "40px",
              width: "auto",
              objectFit: "contain",
              display: "block",
            }}
          />
        </button>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: isMobile ? "5px" : "7px",
            alignItems: "center",
          }}
        >
          <button
            type="button"
            onClick={openAbout}
            className="magic-btn"
            style={{
              padding: isMobile ? "6px 9px" : "7px 11px",
              fontSize: isMobile ? "11px" : "12px",
              fontWeight: 700,
              color: page === "about" ? "#FFFFFF" : "#22387A",
              background:
                page === "about"
                  ? "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)"
                  : "rgba(255, 255, 255, 0.92)",
              border: page === "about" ? "none" : "1px solid #BDD0F5",
              borderRadius: "999px",
              cursor: "pointer",
              lineHeight: 1.2,
              whiteSpace: "nowrap",
            }}
          >
            {isMobile ? "소개" : "동아리 소개"}
          </button>

          <button
            type="button"
            onClick={openRule}
            className="magic-btn"
            style={{
              padding: isMobile ? "6px 10px" : "7px 11px",
              fontSize: isMobile ? "11px" : "12px",
              fontWeight: 700,
              color: page === "rule" ? "#FFFFFF" : "#22387A",
              background:
                page === "rule"
                  ? "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)"
                  : "#D4E0FA",
              border: "none",
              borderRadius: "999px",
              cursor: "pointer",
              lineHeight: 1.2,
              whiteSpace: "nowrap",
            }}
          >
            새소RULE
          </button>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="새벽소리 인스타그램"
            title="Instagram"
            className="magic-btn"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: isMobile ? "30px" : "32px",
              height: isMobile ? "30px" : "32px",
              color: "#22387A",
              backgroundColor: "rgba(255, 255, 255, 0.92)",
              border: "1px solid #BDD0F5",
              borderRadius: "999px",
              textDecoration: "none",
            }}
          >
            <InstagramIcon size={15} />
          </a>

          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="새벽소리 유튜브"
            title="YouTube"
            className="magic-btn"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: isMobile ? "30px" : "32px",
              height: isMobile ? "30px" : "32px",
              color: "#22387A",
              backgroundColor: "rgba(255, 255, 255, 0.92)",
              border: "1px solid #BDD0F5",
              borderRadius: "999px",
              textDecoration: "none",
            }}
          >
            <YoutubeIcon size={15} />
          </a>

          {currentUser ? (
            <>
              <button
                type="button"
                onClick={() => openMemberArea("roster")}
                className="magic-btn"
                style={{
                  padding: isMobile ? "6px 10px" : "7px 13px",
                  fontSize: isMobile ? "11px" : "12px",
                  fontWeight: 700,
                  background:
                    page === "member"
                      ? "linear-gradient(135deg, #162B6E 0%, #3B287E 100%)"
                      : "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "999px",
                  cursor: "pointer",
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                }}
              >
                {isMobile ? "회원 공간" : `회원 공간 (${currentUser.name})`}
              </button>

              <button
                type="button"
                onClick={handleLogout}
                style={{
                  padding: isMobile ? "6px 8px" : "7px 10px",
                  fontSize: isMobile ? "11px" : "12px",
                  fontWeight: 600,
                  color: "#4B619E",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                }}
              >
                로그아웃
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => openLogin("login")}
                className="magic-btn"
                style={{
                  padding: isMobile ? "6px 9px" : "7px 11px",
                  fontSize: isMobile ? "11px" : "12px",
                  fontWeight: page === "login" ? 700 : 600,
                  color: page === "login" ? "#1B2E68" : "#2D448A",
                  background: page === "login" ? "#D4E0FA" : "transparent",
                  border: "none",
                  borderRadius: "999px",
                  cursor: "pointer",
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                }}
              >
                {isMobile ? "로그인" : "회원 로그인"}
              </button>

              <button
                type="button"
                onClick={openApply}
                className="magic-btn"
                style={{
                  padding: isMobile ? "6px 11px" : "7px 14px",
                  fontSize: isMobile ? "11px" : "12px",
                  fontWeight: 600,
                  background:
                    page === "apply"
                      ? "linear-gradient(135deg, #162B6E 0%, #3B287E 100%)"
                      : "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "999px",
                  cursor: "pointer",
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                }}
              >
                신입 지원
              </button>
            </>
          )}
        </div>
      </header>

      {/* ===================== 0-A. 자세한 동아리 소개 화면 ===================== */}
      {page === "about" && (
        <div
          style={{
            maxWidth: "880px",
            margin: "0 auto",
            padding: isMobile ? "32px 20px 80px" : "56px 36px 110px",
            animation: "heroRise 0.65s cubic-bezier(0.22, 1, 0.36, 1) both",
          }}
        >
          <button
            type="button"
            onClick={goHome}
            style={{
              background: "transparent",
              border: "none",
              color: "#2C4696",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
              padding: 0,
              marginBottom: "20px",
            }}
          >
            ← 홈으로 돌아가기
          </button>

          <div
            style={{
              background:
                "linear-gradient(135deg, #162B6E 0%, #273B8C 52%, #4F389E 100%)",
              color: "#FFFFFF",
              borderRadius: isMobile ? "22px" : "28px",
              padding: isMobile ? "30px 22px" : "48px 44px",
              boxShadow: "0 18px 40px rgba(22, 43, 110, 0.22)",
              marginBottom: "24px",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "6px 13px",
                fontSize: "11px",
                fontWeight: 800,
                letterSpacing: "0.08em",
                backgroundColor: "rgba(255, 255, 255, 0.16)",
                color: "#DCE7FC",
                borderRadius: "999px",
                marginBottom: "16px",
              }}
            >
              SINCE 1988 · CHOSUN UNIV. IT CONVERGENCE
            </div>

            <h1
              style={{
                fontSize: isMobile ? "25px" : "36px",
                fontWeight: 800,
                lineHeight: 1.38,
                color: "#FFFFFF",
                margin: "0 0 24px",
                letterSpacing: "-0.02em",
                wordBreak: "keep-all",
              }}
            >
              1980년대 초의 울림에서 시작해, 오늘날의 무대를 채우는 IT융합대학 대표 밴드 동아리 &apos;새벽소리&apos;
            </h1>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile
                  ? "repeat(2, 1fr)"
                  : "repeat(4, 1fr)",
                gap: "12px",
                borderTop: "1px solid rgba(255, 255, 255, 0.2)",
                paddingTop: "20px",
              }}
            >
              {[
                { label: "공식 창립", value: "1988년" },
                { label: "이어온 전통", value: "현재 38기" },
                { label: "정기공연", value: "제18회 완료" },
                { label: "활동 공간", value: "IT융합대 4208호" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    borderRadius: "14px",
                    padding: "12px 14px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#BED0FA",
                      marginBottom: "4px",
                    }}
                  >
                    {stat.label}
                  </div>
                  <div
                    style={{
                      fontSize: isMobile ? "16px" : "18px",
                      fontWeight: 800,
                      color: "#FFFFFF",
                    }}
                  >
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            <div
              className="magic-card"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.94)",
                borderRadius: "22px",
                padding: isMobile ? "24px 20px" : "34px 36px",
                border: "1px solid #C4D2F2",
                boxShadow: "0 8px 22px rgba(27, 46, 102, 0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "14px",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "28px",
                    height: "28px",
                    borderRadius: "999px",
                    background:
                      "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                    color: "#FFFFFF",
                    fontSize: "12px",
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  01
                </span>
                <h2
                  style={{
                    fontSize: isMobile ? "20px" : "24px",
                    fontWeight: 800,
                    color: "#1B2E68",
                    margin: 0,
                  }}
                >
                  우리의 역사와 발자취
                </h2>
              </div>

              <p
                style={{
                  fontSize: isMobile ? "14px" : "15.5px",
                  color: "#2C4285",
                  lineHeight: 1.8,
                  margin: "0 0 14px",
                  wordBreak: "keep-all",
                }}
              >
                새벽소리는 1980년대 초반, 음악을 사랑하는 학우들의 자발적인 모임으로 첫발을 내디뎠습니다. 이후 탄탄한 체계를 갖추며 1988년 공식 창립되어 현재 38기에 이르기까지, 조선대학교 단과대 밴드 동아리 중 가장 오랜 역사와 전통을 이어오고 있습니다.
              </p>

              <p
                style={{
                  fontSize: isMobile ? "14px" : "15.5px",
                  color: "#2C4285",
                  lineHeight: 1.8,
                  margin: "0 0 18px",
                  wordBreak: "keep-all",
                }}
              >
                공과대학 컴퓨터공학과 동아리로 출발한 새벽소리는 2010년대 초반 이후 컴퓨터공학, 인공지능공학, 정보통신공학, 정보보안학, 전자공학 등 IT융합대학의 다양한 전공 학우들이 함께 어우러져 음악으로 소통하는 공간으로 확장되었습니다.
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                {[
                  "컴퓨터공학",
                  "인공지능공학",
                  "정보통신공학",
                  "정보보안학",
                  "전자공학",
                ].map((major) => (
                  <span
                    key={major}
                    style={{
                      padding: "5px 12px",
                      fontSize: "12px",
                      fontWeight: 700,
                      borderRadius: "999px",
                      backgroundColor: "#E3ECFC",
                      color: "#22387A",
                    }}
                  >
                    #{major}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="magic-card"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.94)",
                borderRadius: "22px",
                padding: isMobile ? "24px 20px" : "34px 36px",
                border: "1px solid #C4D2F2",
                boxShadow: "0 8px 22px rgba(27, 46, 102, 0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "14px",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "28px",
                    height: "28px",
                    borderRadius: "999px",
                    background:
                      "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                    color: "#FFFFFF",
                    fontSize: "12px",
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  02
                </span>
                <h2
                  style={{
                    fontSize: isMobile ? "20px" : "24px",
                    fontWeight: 800,
                    color: "#1B2E68",
                    margin: 0,
                  }}
                >
                  이름에 담긴 이야기
                </h2>
              </div>

              <p
                style={{
                  fontSize: isMobile ? "14px" : "15.5px",
                  color: "#2C4285",
                  lineHeight: 1.8,
                  margin: 0,
                  wordBreak: "keep-all",
                }}
              >
                &apos;새벽소리&apos;라는 이름에는 여러 흥미로운 유래가 전해집니다. 1980년대 광주와 1988년이라는 시대적 배경 속에서 &apos;어둠을 걷어내고 새벽을 깨우는 소리&apos;라는 깊은 의미를 담았다는 이야기부터, 선배들이 직관적이고 담백하게 지었다는 유쾌한 비화까지—그 모든 이야기가 모여 지금의 새벽소리를 만들었습니다.
              </p>
            </div>

            <div
              className="magic-card"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.94)",
                borderRadius: "22px",
                padding: isMobile ? "24px 20px" : "34px 36px",
                border: "1px solid #C4D2F2",
                boxShadow: "0 8px 22px rgba(27, 46, 102, 0.06)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "14px",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "28px",
                    height: "28px",
                    borderRadius: "999px",
                    background:
                      "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                    color: "#FFFFFF",
                    fontSize: "12px",
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  03
                </span>
                <h2
                  style={{
                    fontSize: isMobile ? "20px" : "24px",
                    fontWeight: 800,
                    color: "#1B2E68",
                    margin: 0,
                  }}
                >
                  우리의 무대와 음악
                </h2>
              </div>

              <p
                style={{
                  fontSize: isMobile ? "14px" : "15.5px",
                  color: "#2C4285",
                  lineHeight: 1.8,
                  margin: "0 0 14px",
                  wordBreak: "keep-all",
                }}
              >
                2008년 첫 정기공연을 시작으로 올해 제18회 정기공연을 성공적으로 마치며 매년 뜨거운 무대를 선보이고 있습니다.
              </p>

              <p
                style={{
                  fontSize: isMobile ? "14px" : "15.5px",
                  color: "#2C4285",
                  lineHeight: 1.8,
                  margin: "0 0 20px",
                  wordBreak: "keep-all",
                }}
              >
                보컬, 기타(일렉·통기타), 베이스, 피아노(건반), 퍼커션까지 다채로운 세션이 어우러져 어쿠스틱의 따뜻한 감성부터 폭발적인 밴드 사운드까지 폭넓은 음악을 만들어갑니다. 전공의 경계를 넘어 음악이라는 하나의 언어로 합을 맞추는 곳, 새벽소리에서 여러분의 대학 생활에 잊지 못할 한 추억을 만들어 보세요!
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                {[
                  "보컬",
                  "기타 (일렉·통기타)",
                  "베이스",
                  "피아노 (건반)",
                  "퍼커션",
                ].map((session) => (
                  <span
                    key={session}
                    style={{
                      padding: "6px 13px",
                      fontSize: "12px",
                      fontWeight: 700,
                      borderRadius: "999px",
                      backgroundColor: "#DCE7FC",
                      color: "#1B2E68",
                    }}
                  >
                    {session}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: "26px",
              background:
                "linear-gradient(135deg, #D1E1FA 0%, #DCE0F9 100%)",
              border: "1px solid #BDD0F5",
              borderRadius: "22px",
              padding: isMobile ? "22px 20px" : "28px 34px",
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              justifyContent: "space-between",
              alignItems: isMobile ? "flex-start" : "center",
              gap: "16px",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: isMobile ? "17px" : "20px",
                  fontWeight: 800,
                  color: "#1B2E68",
                  marginBottom: "4px",
                }}
              >
                38기의 새로운 울림을 함께 채워갈 주인공을 기다립니다
              </div>
              <div
                style={{
                  fontSize: "13.5px",
                  color: "#3F5494",
                }}
              >
                IT융합대학 학우라면 악기를 처음 다뤄보더라도 언제든 환영합니다!
              </div>
            </div>
            <button
              type="button"
              onClick={openApply}
              className="magic-btn"
              style={{
                padding: "13px 24px",
                fontSize: "14px",
                fontWeight: 700,
                background:
                  "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "999px",
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              신입 지원하기 →
            </button>
          </div>
        </div>
      )}

      {/* ===================== 0-B. 새벽소리 RULE 화면 ===================== */}
      {page === "rule" && (
        <div
          style={{
            maxWidth: "820px",
            margin: "0 auto",
            padding: isMobile ? "32px 20px 80px" : "56px 36px 110px",
            animation: "heroRise 0.65s cubic-bezier(0.22, 1, 0.36, 1) both",
          }}
        >
          <button
            type="button"
            onClick={goHome}
            style={{
              background: "transparent",
              border: "none",
              color: "#2C4696",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
              padding: 0,
              marginBottom: "20px",
            }}
          >
            ← 홈으로 돌아가기
          </button>

          <div
            style={{
              display: "inline-block",
              padding: "6px 14px",
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "0.08em",
              backgroundColor: "#D4E0FA",
              color: "#22387A",
              borderRadius: "999px",
              marginBottom: "12px",
            }}
          >
            2026 DAYBREAK SOUND RULE
          </div>

          <h1
            style={{
              fontSize: isMobile ? "30px" : "44px",
              fontWeight: 800,
              lineHeight: 1.25,
              color: "#1B2E68",
              margin: "0 0 12px",
              letterSpacing: "-0.02em",
            }}
          >
            &lt;2026년 새벽소리 RULE&gt;
          </h1>

          <p
            style={{
              fontSize: isMobile ? "14px" : "15px",
              color: "#3F5494",
              margin: "0 0 32px",
              lineHeight: 1.6,
            }}
          >
            즐겁고 건강한 동방 생활을 위해 새벽소리 부원 모두가 함께 지키는 약속입니다.
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            {CLUB_RULES.map((rule, idx) => (
              <div
                key={rule.num}
                className="magic-card"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.94)",
                  borderRadius: "20px",
                  padding: isMobile ? "18px 20px" : "24px 28px",
                  border: rule.important
                    ? "2px solid #4C389E"
                    : "1px solid #C4D2F2",
                  boxShadow: rule.important
                    ? "0 12px 28px rgba(76, 56, 158, 0.16)"
                    : "0 6px 18px rgba(27, 46, 102, 0.05)",
                  animation: `heroRise 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${
                    idx * 0.06
                  }s both`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "8px",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "28px",
                      height: "28px",
                      borderRadius: "999px",
                      background:
                        "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                      color: "#FFFFFF",
                      fontSize: "12px",
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {rule.num}
                  </span>

                  <h2
                    style={{
                      fontSize: isMobile ? "17px" : "20px",
                      fontWeight: 800,
                      color: "#1B2E68",
                      margin: 0,
                      lineHeight: 1.35,
                    }}
                  >
                    {rule.title}
                  </h2>

                  {rule.important && (
                    <span
                      style={{
                        padding: "4px 10px",
                        fontSize: "11px",
                        fontWeight: 800,
                        borderRadius: "999px",
                        backgroundColor: "#FDECEC",
                        color: "#C92A2A",
                        marginLeft: "auto",
                        flexShrink: 0,
                      }}
                    >
                      ★ 중요!!!
                    </span>
                  )}
                </div>

                <p
                  style={{
                    margin: 0,
                    paddingLeft: "40px",
                    fontSize: isMobile ? "13px" : "14px",
                    fontWeight: 600,
                    color: "#2C4696",
                    lineHeight: 1.5,
                  }}
                >
                  - {rule.sub}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================== 1. 신입 지원 화면 ===================== */}
      {page === "apply" && (
        <div
          style={{
            maxWidth: "820px",
            margin: "0 auto",
            padding: isMobile ? "32px 20px 80px" : "56px 32px 100px",
            animation: "heroRise 0.65s cubic-bezier(0.22, 1, 0.36, 1) both",
          }}
        >
          <button
            type="button"
            onClick={goHome}
            style={{
              background: "transparent",
              border: "none",
              color: "#2C4696",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
              padding: 0,
              marginBottom: "20px",
            }}
          >
            ← 홈으로 돌아가기
          </button>

          <div
            style={{
              fontSize: "12px",
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: "#2C4696",
              marginBottom: "10px",
            }}
          >
            JOIN THE NEXT CHAPTER
          </div>

          <h1
            style={{
              fontSize: isMobile ? "32px" : "44px",
              fontWeight: 800,
              lineHeight: 1.24,
              color: "#1B2E68",
              margin: "0 0 14px",
              letterSpacing: "-0.02em",
            }}
          >
            당신의 관심사를
            <br />
            함께 펼쳐봐요.
          </h1>

          <p
            style={{
              fontSize: isMobile ? "14px" : "15px",
              color: "#3F5494",
              margin: "0 0 28px",
              lineHeight: 1.6,
            }}
          >
            잘하는 것보다 좋아하는 마음을 기다립니다. 아래 내용을 편하게 작성해 주세요.
          </p>

          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.94)",
              borderRadius: isMobile ? "22px" : "28px",
              padding: isMobile ? "24px 20px" : "40px",
              border: "1px solid #C4D2F2",
              boxShadow: "0 12px 32px rgba(27, 46, 102, 0.08)",
            }}
          >
            {applySubmitted ? (
              <div style={{ textAlign: "center", padding: "24px 12px" }}>
                <div
                  style={{
                    display: "inline-block",
                    padding: "6px 14px",
                    borderRadius: "999px",
                    backgroundColor: "#D4E0FA",
                    color: "#22387A",
                    fontSize: "12px",
                    fontWeight: 700,
                    marginBottom: "16px",
                  }}
                >
                  APPLICATION RECEIVED
                </div>
                <h2
                  style={{
                    fontSize: isMobile ? "22px" : "26px",
                    fontWeight: 800,
                    color: "#1B2E68",
                    marginBottom: "10px",
                  }}
                >
                  {applyForm.name || "지원자"}님, 지원서가 접수되었습니다!
                </h2>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#3F5494",
                    marginBottom: "28px",
                    lineHeight: 1.6,
                  }}
                >
                  입력하신 연락처({applyForm.phone || "미입력"})로 면접 및 오리엔테이션 안내를 드리겠습니다.
                </p>
                <button
                  type="button"
                  onClick={goHome}
                  className="magic-btn"
                  style={{
                    padding: "13px 26px",
                    fontSize: "14px",
                    fontWeight: 700,
                    background:
                      "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "999px",
                    cursor: "pointer",
                  }}
                >
                  메인 화면으로 돌아가기
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                    gap: "18px",
                    marginBottom: "18px",
                  }}
                >
                  <div>
                    <label style={labelStyle}>이름</label>
                    <input
                      type="text"
                      required
                      placeholder="홍길동"
                      value={applyForm.name}
                      onChange={(e) =>
                        setApplyForm({ ...applyForm, name: e.target.value })
                      }
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>이메일</label>
                    <input
                      type="email"
                      required
                      placeholder="hello@example.com"
                      value={applyForm.email}
                      onChange={(e) =>
                        setApplyForm({ ...applyForm, email: e.target.value })
                      }
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                    gap: "18px",
                    marginBottom: "18px",
                  }}
                >
                  <div>
                    <label style={labelStyle}>연락처</label>
                    <input
                      type="tel"
                      required
                      placeholder="010-0000-0000"
                      value={applyForm.phone}
                      onChange={(e) =>
                        setApplyForm({ ...applyForm, phone: e.target.value })
                      }
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>학과</label>
                    <input
                      type="text"
                      required
                      placeholder="인공지능공학전공"
                      value={applyForm.major}
                      onChange={(e) =>
                        setApplyForm({ ...applyForm, major: e.target.value })
                      }
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div
                  style={{
                    maxWidth: isMobile ? "100%" : "350px",
                    marginBottom: "18px",
                  }}
                >
                  <label style={labelStyle}>학번</label>
                  <input
                    type="text"
                    required
                    placeholder="20270000"
                    value={applyForm.studentId}
                    onChange={(e) =>
                      setApplyForm({ ...applyForm, studentId: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>

                <div style={{ marginBottom: "24px" }}>
                  <label style={labelStyle}>지원 동기</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="새벽소리와 함께하고 싶은 이유를 들려주세요."
                    value={applyForm.motivation}
                    onChange={(e) =>
                      setApplyForm({ ...applyForm, motivation: e.target.value })
                    }
                    style={{
                      ...inputStyle,
                      resize: "vertical",
                    }}
                  />
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="submit"
                    className="magic-btn"
                    style={{
                      width: isMobile ? "100%" : "auto",
                      padding: "14px 28px",
                      fontSize: "15px",
                      fontWeight: 700,
                      background:
                        "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "999px",
                      cursor: "pointer",
                    }}
                  >
                    지원서 제출하기 →
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ===================== 2. 회원 로그인 & 회원가입 화면 ===================== */}
      {page === "login" && (
        <div
          style={{
            maxWidth: "460px",
            margin: "0 auto",
            padding: isMobile ? "36px 20px 90px" : "68px 24px 120px",
            animation: "heroRise 0.65s cubic-bezier(0.22, 1, 0.36, 1) both",
          }}
        >
          <button
            type="button"
            onClick={goHome}
            style={{
              background: "transparent",
              border: "none",
              color: "#2C4696",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
              padding: 0,
              marginBottom: "20px",
            }}
          >
            ← 홈으로 돌아가기
          </button>

          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.94)",
              borderRadius: isMobile ? "22px" : "28px",
              padding: isMobile ? "28px 22px" : "38px 36px",
              border: "1px solid #C4D2F2",
              boxShadow: "0 12px 32px rgba(27, 46, 102, 0.1)",
            }}
          >
            {/* 로그인 / 회원가입 탭 전환 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "6px",
                backgroundColor: "#E3ECFC",
                padding: "5px",
                borderRadius: "999px",
                marginBottom: "24px",
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setLoginMessage("");
                }}
                style={{
                  padding: "9px 12px",
                  fontSize: "13px",
                  fontWeight: 700,
                  borderRadius: "999px",
                  border: "none",
                  cursor: "pointer",
                  backgroundColor:
                    authMode === "login" ? "#1E3A8A" : "transparent",
                  color: authMode === "login" ? "#FFFFFF" : "#2C4696",
                  transition: "all 0.2s ease",
                }}
              >
                회원 로그인
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode("signup");
                  setLoginMessage("");
                }}
                style={{
                  padding: "9px 12px",
                  fontSize: "13px",
                  fontWeight: 700,
                  borderRadius: "999px",
                  border: "none",
                  cursor: "pointer",
                  backgroundColor:
                    authMode === "signup" ? "#1E3A8A" : "transparent",
                  color: authMode === "signup" ? "#FFFFFF" : "#2C4696",
                  transition: "all 0.2s ease",
                }}
              >
                부원 회원가입
              </button>
            </div>

            {authMode === "login" ? (
              <>
                <h1
                  style={{
                    fontSize: isMobile ? "23px" : "26px",
                    fontWeight: 800,
                    color: "#1B2E68",
                    margin: "0 0 8px",
                  }}
                >
                  새벽소리 회원 로그인
                </h1>
                <p
                  style={{
                    fontSize: "13.5px",
                    color: "#3F5494",
                    margin: "0 0 22px",
                    lineHeight: 1.5,
                  }}
                >
                  공식일정, 공지사항, 2026 동아리원 명단은 로그인 후 열람할 수 있습니다.
                </p>

                <form onSubmit={handleLoginSubmit}>
                  <div style={{ marginBottom: "16px" }}>
                    <label style={labelStyle}>아이디</label>
                    <input
                      type="text"
                      placeholder="아이디를 입력하세요"
                      value={loginForm.username}
                      onChange={(e) =>
                        setLoginForm({ ...loginForm, username: e.target.value })
                      }
                      style={inputStyle}
                    />
                  </div>

                  <div style={{ marginBottom: "20px" }}>
                    <label style={labelStyle}>비밀번호</label>
                    <input
                      type="password"
                      placeholder="비밀번호를 입력하세요"
                      value={loginForm.password}
                      onChange={(e) =>
                        setLoginForm({ ...loginForm, password: e.target.value })
                      }
                      style={inputStyle}
                    />
                  </div>

                  {loginMessage && (
                    <div
                      style={{
                        padding: "12px 14px",
                        borderRadius: "12px",
                        backgroundColor: "#FDECEC",
                        color: "#C92A2A",
                        fontSize: "13px",
                        fontWeight: 600,
                        marginBottom: "18px",
                        lineHeight: 1.5,
                      }}
                    >
                      {loginMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="magic-btn"
                    style={{
                      width: "100%",
                      padding: "14px",
                      fontSize: "15px",
                      fontWeight: 700,
                      background:
                        "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "999px",
                      cursor: "pointer",
                    }}
                  >
                    로그인하고 회원 공간 입장 →
                  </button>
                </form>

                <div
                  style={{
                    marginTop: "16px",
                    padding: "11px 14px",
                    borderRadius: "12px",
                    backgroundColor: "#EEF4FF",
                    fontSize: "12px",
                    color: "#3F5494",
                    lineHeight: 1.5,
                  }}
                >
                  체험용 계정: 아이디 <strong>daybreak</strong> / 비밀번호{" "}
                  <strong>1234</strong> (또는 위 &apos;부원 회원가입&apos;에서 직접 가입 가능)
                </div>
              </>
            ) : (
              <>
                <h1
                  style={{
                    fontSize: isMobile ? "23px" : "26px",
                    fontWeight: 800,
                    color: "#1B2E68",
                    margin: "0 0 8px",
                  }}
                >
                  새벽소리 부원 회원가입
                </h1>
                <p
                  style={{
                    fontSize: "13.5px",
                    color: "#3F5494",
                    margin: "0 0 22px",
                    lineHeight: 1.5,
                  }}
                >
                  가입 즉시 회원 전용 페이지(일정 · 공지 · 명단)로 이동합니다.
                </p>

                <form onSubmit={handleSignupSubmit}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1.4fr 1fr",
                      gap: "12px",
                      marginBottom: "14px",
                    }}
                  >
                    <div>
                      <label style={labelStyle}>이름</label>
                      <input
                        type="text"
                        required
                        placeholder="예: 오창효"
                        value={signupForm.name}
                        onChange={(e) =>
                          setSignupForm({ ...signupForm, name: e.target.value })
                        }
                        style={inputStyle}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>기수</label>
                      <select
                        value={signupForm.generation}
                        onChange={(e) =>
                          setSignupForm({
                            ...signupForm,
                            generation: e.target.value,
                          })
                        }
                        style={inputStyle}
                      >
                        {["32기", "33기", "34기", "35기", "36기", "37기", "38기"].map(
                          (g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>

                  <div style={{ marginBottom: "14px" }}>
                    <label style={labelStyle}>아이디</label>
                    <input
                      type="text"
                      required
                      placeholder="사용할 아이디 입력"
                      value={signupForm.username}
                      onChange={(e) =>
                        setSignupForm({
                          ...signupForm,
                          username: e.target.value,
                        })
                      }
                      style={inputStyle}
                    />
                  </div>

                  <div style={{ marginBottom: "20px" }}>
                    <label style={labelStyle}>비밀번호</label>
                    <input
                      type="password"
                      required
                      placeholder="사용할 비밀번호 입력"
                      value={signupForm.password}
                      onChange={(e) =>
                        setSignupForm({
                          ...signupForm,
                          password: e.target.value,
                        })
                      }
                      style={inputStyle}
                    />
                  </div>

                  {loginMessage && (
                    <div
                      style={{
                        padding: "12px 14px",
                        borderRadius: "12px",
                        backgroundColor: "#FDECEC",
                        color: "#C92A2A",
                        fontSize: "13px",
                        fontWeight: 600,
                        marginBottom: "18px",
                      }}
                    >
                      {loginMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="magic-btn"
                    style={{
                      width: "100%",
                      padding: "14px",
                      fontSize: "15px",
                      fontWeight: 700,
                      background:
                        "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "999px",
                      cursor: "pointer",
                    }}
                  >
                    회원가입 완료하고 입장하기 →
                  </button>
                </form>
              </>
            )}

            <div
              style={{
                marginTop: "22px",
                paddingTop: "16px",
                borderTop: "1px solid #DCE5F8",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "13px",
                color: "#4F65A3",
              }}
            >
              <span>새벽소리 신입 모집 지원은?</span>
              <button
                type="button"
                onClick={openApply}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#22387A",
                  fontWeight: 700,
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                신입 지원하기 →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== 3. 회원 전용 페이지 (로그인 후 접근) ===================== */}
      {page === "member" && currentUser && (
        <div
          style={{
            maxWidth: "1040px",
            margin: "0 auto",
            padding: isMobile ? "28px 18px 80px" : "48px 36px 110px",
            animation: "heroRise 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
          }}
        >
          {/* 상단 회원 환영 배너 */}
          <div
            style={{
              background:
                "linear-gradient(135deg, #162B6E 0%, #273B8C 52%, #4F389E 100%)",
              color: "#FFFFFF",
              borderRadius: isMobile ? "22px" : "28px",
              padding: isMobile ? "24px 20px" : "34px 40px",
              marginBottom: "22px",
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              justifyContent: "space-between",
              alignItems: isMobile ? "flex-start" : "center",
              gap: "16px",
              boxShadow: "0 16px 36px rgba(22, 43, 110, 0.22)",
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-block",
                  padding: "5px 12px",
                  borderRadius: "999px",
                  backgroundColor: "rgba(255, 255, 255, 0.16)",
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: "#DCE7FC",
                  marginBottom: "10px",
                }}
              >
                DAYBREAK SOUND MEMBER LOUNGE
              </div>
              <h1
                style={{
                  fontSize: isMobile ? "22px" : "30px",
                  fontWeight: 800,
                  margin: "0 0 6px",
                  color: "#FFFFFF",
                }}
              >
                반갑습니다, {currentUser.generation} {currentUser.name}님!
              </h1>
              <p
                style={{
                  fontSize: "13.5px",
                  color: "#DCE7FC",
                  margin: 0,
                }}
              >
                새벽소리 부원 전용 공식일정, 공지사항, 2026 동아리원 명단을 확인할 수 있습니다.
              </p>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                type="button"
                onClick={goHome}
                style={{
                  padding: "10px 16px",
                  fontSize: "12.5px",
                  fontWeight: 700,
                  backgroundColor: "rgba(255, 255, 255, 0.16)",
                  color: "#FFFFFF",
                  border: "1px solid rgba(255, 255, 255, 0.25)",
                  borderRadius: "999px",
                  cursor: "pointer",
                }}
              >
                메인 홈으로
              </button>
              <button
                type="button"
                onClick={handleLogout}
                style={{
                  padding: "10px 16px",
                  fontSize: "12.5px",
                  fontWeight: 700,
                  backgroundColor: "#FFFFFF",
                  color: "#1B2E68",
                  border: "none",
                  borderRadius: "999px",
                  cursor: "pointer",
                }}
              >
                로그아웃
              </button>
            </div>
          </div>

          {/* 3개 하위 페이지 전환 탭 바 */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "8px",
              backgroundColor: "rgba(255, 255, 255, 0.9)",
              padding: "7px",
              borderRadius: "18px",
              border: "1px solid #C4D2F2",
              marginBottom: "24px",
            }}
          >
            {[
              { id: "roster" as MemberTab, label: "동아리원 명단 (2026)" },
              { id: "schedule" as MemberTab, label: "공식일정" },
              { id: "notice" as MemberTab, label: "공지사항" },
            ].map((tab) => {
              const active = memberTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMemberTab(tab.id)}
                  style={{
                    padding: isMobile ? "11px 8px" : "13px 16px",
                    fontSize: isMobile ? "12.5px" : "14.5px",
                    fontWeight: 800,
                    borderRadius: "13px",
                    border: "none",
                    cursor: "pointer",
                    background: active
                      ? "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)"
                      : "transparent",
                    color: active ? "#FFFFFF" : "#2C4696",
                    transition: "all 0.2s ease",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* ---------- 탭 1: 동아리원 명단 (2026) ---------- */}
          {memberTab === "roster" && (
            <div>
              {/* 기수 필터 및 검색창 */}
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.94)",
                  borderRadius: "20px",
                  padding: isMobile ? "18px 16px" : "22px 26px",
                  border: "1px solid #C4D2F2",
                  marginBottom: "22px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: isMobile ? "column" : "row",
                    justifyContent: "space-between",
                    alignItems: isMobile ? "flex-start" : "center",
                    gap: "10px",
                  }}
                >
                  <div>
                    <h2
                      style={{
                        fontSize: isMobile ? "19px" : "22px",
                        fontWeight: 800,
                        color: "#1B2E68",
                        margin: 0,
                      }}
                    >
                      새벽소리 회원 명단 (2026)
                    </h2>
                    <p
                      style={{
                        fontSize: "12.5px",
                        color: "#4B619E",
                        margin: "4px 0 0",
                      }}
                    >
                      총 {roster.length}명 · 기수별 필터 및 프로필(역할·나이·사진) 수정 가능
                    </p>
                  </div>

                  <input
                    type="text"
                    placeholder="이름, 포지션, 역할, 상태 검색..."
                    value={rosterSearch}
                    onChange={(e) => setRosterSearch(e.target.value)}
                    style={{
                      ...inputStyle,
                      width: isMobile ? "100%" : "260px",
                      padding: "10px 14px",
                      fontSize: "13px",
                    }}
                  />
                </div>

                {/* 기수 필터 칩 */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "7px",
                  }}
                >
                  {generations.map((gen) => {
                    const isSelected = selectedGen === gen;
                    return (
                      <button
                        key={gen}
                        type="button"
                        onClick={() => setSelectedGen(gen)}
                        style={{
                          padding: "6px 13px",
                          fontSize: "12.5px",
                          fontWeight: 700,
                          borderRadius: "999px",
                          border: isSelected ? "none" : "1px solid #BDD0F5",
                          backgroundColor: isSelected ? "#1E3A8A" : "#F3F7FF",
                          color: isSelected ? "#FFFFFF" : "#22387A",
                          cursor: "pointer",
                        }}
                      >
                        {gen}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 기수별 회원 카드 섹션 */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                }}
              >
                {groupedRoster.map((group) => (
                  <div
                    key={group.generation}
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.94)",
                      borderRadius: "22px",
                      padding: isMobile ? "20px 16px" : "26px 28px",
                      border: "1px solid #C4D2F2",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginBottom: "16px",
                        paddingBottom: "12px",
                        borderBottom: "1px solid #DCE5F8",
                      }}
                    >
                      <span
                        style={{
                          padding: "5px 13px",
                          borderRadius: "999px",
                          background:
                            "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                          color: "#FFFFFF",
                          fontSize: "13px",
                          fontWeight: 800,
                        }}
                      >
                        {group.generation}
                      </span>
                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: 700,
                          color: "#4B619E",
                        }}
                      >
                        {group.members.length}명
                      </span>
                    </div>

                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: isMobile
                          ? "1fr"
                          : "repeat(3, 1fr)",
                        gap: "12px",
                      }}
                    >
                      {group.members.map((member) => {
                        const isEditing = editingMemberId === member.id;
                        const isMilitary = member.status === "군휴학";
                        const isLeaveOrSenior =
                          member.status === "휴학 / 4학년";

                        return (
                          <div
                            key={member.id}
                            className="magic-card"
                            style={{
                              backgroundColor: "#F6F9FF",
                              borderRadius: "16px",
                              padding: "16px",
                              border: "1px solid #D3E0FA",
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "space-between",
                              gap: "10px",
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "12px",
                              }}
                            >
                              {/* 프로필 사진 또는 이니셜 아바타 */}
                              {member.photoUrl ? (
                                <img
                                  src={member.photoUrl}
                                  alt={member.name}
                                  style={{
                                    width: "46px",
                                    height: "46px",
                                    borderRadius: "999px",
                                    objectFit: "cover",
                                    border: "2px solid #BDD0F5",
                                    flexShrink: 0,
                                  }}
                                />
                              ) : (
                                <div
                                  style={{
                                    width: "46px",
                                    height: "46px",
                                    borderRadius: "999px",
                                    background:
                                      "linear-gradient(135deg, #27449C 0%, #5B43B8 100%)",
                                    color: "#FFFFFF",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "16px",
                                    fontWeight: 800,
                                    flexShrink: 0,
                                  }}
                                >
                                  {member.name.slice(0, 1)}
                                </div>
                              )}

                              <div style={{ flex: 1, minWidth: 0 }}>
                                {/* 이름 + 옆에 작은 글씨 포지션 */}
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "baseline",
                                    flexWrap: "wrap",
                                    gap: "5px",
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: "16px",
                                      fontWeight: 800,
                                      color: "#1B2E68",
                                    }}
                                  >
                                    {member.name}
                                  </span>

                                  {member.position && (
                                    <span
                                      style={{
                                        fontSize: "11px",
                                        fontWeight: 700,
                                        color: "#3B549E",
                                        backgroundColor: "#E1EBFC",
                                        padding: "2px 7px",
                                        borderRadius: "999px",
                                      }}
                                    >
                                      {member.position}
                                    </span>
                                  )}
                                </div>

                                {/* 기수 · 역할 · 나이 */}
                                <div
                                  style={{
                                    fontSize: "12px",
                                    color: "#4B619E",
                                    marginTop: "4px",
                                  }}
                                >
                                  {member.generation} · {member.role} ·{" "}
                                  {member.age}
                                </div>
                              </div>
                            </div>

                            {/* 상태 배지 및 수정 버튼 */}
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                paddingTop: "8px",
                                borderTop: "1px dashed #D4E0FA",
                              }}
                            >
                              <span
                                style={{
                                  fontSize: "11px",
                                  fontWeight: 800,
                                  padding: "3px 9px",
                                  borderRadius: "999px",
                                  backgroundColor: isMilitary
                                    ? "#E8F5E9"
                                    : isLeaveOrSenior
                                    ? "#FFF4E5"
                                    : "#DCE7FC",
                                  color: isMilitary
                                    ? "#2E7D32"
                                    : isLeaveOrSenior
                                    ? "#B25E09"
                                    : "#1E3A8A",
                                }}
                              >
                                {member.status}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  isEditing
                                    ? setEditingMemberId(null)
                                    : startEditMember(member)
                                }
                                style={{
                                  background: "transparent",
                                  border: "none",
                                  fontSize: "11.5px",
                                  fontWeight: 700,
                                  color: "#5E73AD",
                                  cursor: "pointer",
                                  padding: 0,
                                }}
                              >
                                {isEditing ? "취소" : "프로필 수정"}
                              </button>
                            </div>

                            {/* 인라인 프로필 수정 폼 */}
                            {isEditing && (
                              <div
                                style={{
                                  marginTop: "6px",
                                  paddingTop: "10px",
                                  borderTop: "1px solid #C4D2F2",
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: "8px",
                                }}
                              >
                                <input
                                  type="text"
                                  placeholder="역할 (예: 회장, 기장, 부원)"
                                  value={editDraft.role}
                                  onChange={(e) =>
                                    setEditDraft({
                                      ...editDraft,
                                      role: e.target.value,
                                    })
                                  }
                                  style={{
                                    ...inputStyle,
                                    padding: "8px 10px",
                                    fontSize: "12px",
                                  }}
                                />
                                <input
                                  type="text"
                                  placeholder="나이 (예: 20세 (07년생))"
                                  value={editDraft.age}
                                  onChange={(e) =>
                                    setEditDraft({
                                      ...editDraft,
                                      age: e.target.value,
                                    })
                                  }
                                  style={{
                                    ...inputStyle,
                                    padding: "8px 10px",
                                    fontSize: "12px",
                                  }}
                                />
                                <input
                                  type="url"
                                  placeholder="사진 이미지 URL (선택)"
                                  value={editDraft.photoUrl}
                                  onChange={(e) =>
                                    setEditDraft({
                                      ...editDraft,
                                      photoUrl: e.target.value,
                                    })
                                  }
                                  style={{
                                    ...inputStyle,
                                    padding: "8px 10px",
                                    fontSize: "12px",
                                  }}
                                />
                                <button
                                  type="button"
                                  onClick={() => saveEditMember(member.id)}
                                  style={{
                                    padding: "8px",
                                    fontSize: "12px",
                                    fontWeight: 700,
                                    backgroundColor: "#1E3A8A",
                                    color: "#FFFFFF",
                                    border: "none",
                                    borderRadius: "10px",
                                    cursor: "pointer",
                                  }}
                                >
                                  저장하기
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ---------- 탭 2: 공식일정 ---------- */}
          {memberTab === "schedule" && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.94)",
                  borderRadius: "22px",
                  padding: isMobile ? "22px 18px" : "30px 32px",
                  border: "1px solid #C4D2F2",
                }}
              >
                <h2
                  style={{
                    fontSize: isMobile ? "20px" : "24px",
                    fontWeight: 800,
                    color: "#1B2E68",
                    margin: "0 0 18px",
                  }}
                >
                  새벽소리 공식일정
                </h2>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  {officialSchedules.map((sched) => (
                    <div
                      key={sched.id}
                      className="magic-card"
                      style={{
                        backgroundColor: "#F5F8FF",
                        borderRadius: "16px",
                        padding: "18px 20px",
                        border: "1px solid #D3E0FA",
                        display: "flex",
                        flexDirection: isMobile ? "column" : "row",
                        justifyContent: "space-between",
                        alignItems: isMobile ? "flex-start" : "center",
                        gap: "12px",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "8px",
                            alignItems: "center",
                            marginBottom: "6px",
                          }}
                        >
                          <span
                            style={{
                              padding: "4px 10px",
                              borderRadius: "999px",
                              backgroundColor: "#1E3A8A",
                              color: "#FFFFFF",
                              fontSize: "11.5px",
                              fontWeight: 700,
                            }}
                          >
                            {sched.date}
                          </span>
                          <span
                            style={{
                              padding: "4px 9px",
                              borderRadius: "999px",
                              backgroundColor: "#DCE7FC",
                              color: "#22387A",
                              fontSize: "11px",
                              fontWeight: 700,
                            }}
                          >
                            {sched.category}
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: "17px",
                            fontWeight: 800,
                            color: "#1B2E68",
                            marginBottom: "4px",
                          }}
                        >
                          {sched.title}
                        </div>
                        <div
                          style={{
                            fontSize: "13px",
                            color: "#3F5494",
                          }}
                        >
                          {sched.detail}
                        </div>
                      </div>

                      <div
                        style={{
                          fontSize: "12.5px",
                          fontWeight: 700,
                          color: "#2C4696",
                          backgroundColor: "#FFFFFF",
                          padding: "7px 12px",
                          borderRadius: "10px",
                          border: "1px solid #C4D2F2",
                          whiteSpace: "nowrap",
                        }}
                      >
                        장소 · {sched.place}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 새 공식일정 등록 */}
              <form
                onSubmit={handleAddSchedule}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.94)",
                  borderRadius: "22px",
                  padding: isMobile ? "22px 18px" : "28px 32px",
                  border: "1px solid #C4D2F2",
                }}
              >
                <h3
                  style={{
                    fontSize: "17px",
                    fontWeight: 800,
                    color: "#1B2E68",
                    margin: "0 0 14px",
                  }}
                >
                  + 새 공식일정 추가하기
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "1fr 1.5fr 1fr",
                    gap: "12px",
                    marginBottom: "12px",
                  }}
                >
                  <input
                    type="text"
                    required
                    placeholder="일시 (예: 2027.01.15 18:00)"
                    value={newSched.date}
                    onChange={(e) =>
                      setNewSched({ ...newSched, date: e.target.value })
                    }
                    style={inputStyle}
                  />
                  <input
                    type="text"
                    required
                    placeholder="일정 제목 (예: 겨울방학 합주 점검)"
                    value={newSched.title}
                    onChange={(e) =>
                      setNewSched({ ...newSched, title: e.target.value })
                    }
                    style={inputStyle}
                  />
                  <input
                    type="text"
                    placeholder="장소 (예: 4208호)"
                    value={newSched.place}
                    onChange={(e) =>
                      setNewSched({ ...newSched, place: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: isMobile ? "column" : "row",
                    gap: "12px",
                  }}
                >
                  <input
                    type="text"
                    placeholder="세부 설명 입력"
                    value={newSched.detail}
                    onChange={(e) =>
                      setNewSched({ ...newSched, detail: e.target.value })
                    }
                    style={{ ...inputStyle, flex: 1 }}
                  />
                  <button
                    type="submit"
                    className="magic-btn"
                    style={{
                      padding: "13px 22px",
                      fontSize: "13.5px",
                      fontWeight: 700,
                      background:
                        "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "14px",
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                    }}
                  >
                    일정 등록
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ---------- 탭 3: 공지사항 ---------- */}
          {memberTab === "notice" && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.94)",
                  borderRadius: "22px",
                  padding: isMobile ? "22px 18px" : "30px 32px",
                  border: "1px solid #C4D2F2",
                }}
              >
                <h2
                  style={{
                    fontSize: isMobile ? "20px" : "24px",
                    fontWeight: 800,
                    color: "#1B2E68",
                    margin: "0 0 18px",
                  }}
                >
                  부원 전용 공지사항
                </h2>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  {notices.map((notice) => (
                    <div
                      key={notice.id}
                      className="magic-card"
                      style={{
                        backgroundColor: "#F5F8FF",
                        borderRadius: "16px",
                        padding: "20px 22px",
                        border: notice.pinned
                          ? "1.5px solid #4C389E"
                          : "1px solid #D3E0FA",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "8px",
                          marginBottom: "8px",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          {notice.pinned && (
                            <span
                              style={{
                                padding: "3px 9px",
                                borderRadius: "999px",
                                backgroundColor: "#4C389E",
                                color: "#FFFFFF",
                                fontSize: "11px",
                                fontWeight: 800,
                              }}
                            >
                              중요 공지
                            </span>
                          )}
                          <h3
                            style={{
                              fontSize: "16.5px",
                              fontWeight: 800,
                              color: "#1B2E68",
                              margin: 0,
                            }}
                          >
                            {notice.title}
                          </h3>
                        </div>

                        <span
                          style={{
                            fontSize: "12px",
                            color: "#5E73AD",
                          }}
                        >
                          {notice.author} · {notice.date}
                        </span>
                      </div>

                      <p
                        style={{
                          margin: 0,
                          fontSize: "14px",
                          color: "#2C4285",
                          lineHeight: 1.65,
                          wordBreak: "keep-all",
                        }}
                      >
                        {notice.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 새 공지사항 작성 */}
              <form
                onSubmit={handleAddNotice}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.94)",
                  borderRadius: "22px",
                  padding: isMobile ? "22px 18px" : "28px 32px",
                  border: "1px solid #C4D2F2",
                }}
              >
                <h3
                  style={{
                    fontSize: "17px",
                    fontWeight: 800,
                    color: "#1B2E68",
                    margin: "0 0 14px",
                  }}
                >
                  + 새 공지사항 작성하기
                </h3>
                <div style={{ marginBottom: "12px" }}>
                  <input
                    type="text"
                    required
                    placeholder="공지 제목을 입력하세요"
                    value={newNotice.title}
                    onChange={(e) =>
                      setNewNotice({ ...newNotice, title: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>
                <div style={{ marginBottom: "14px" }}>
                  <textarea
                    required
                    rows={3}
                    placeholder="부원들에게 전달할 공지 내용을 작성하세요"
                    value={newNotice.content}
                    onChange={(e) =>
                      setNewNotice({ ...newNotice, content: e.target.value })
                    }
                    style={{ ...inputStyle, resize: "vertical" }}
                  />
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="submit"
                    className="magic-btn"
                    style={{
                      padding: "12px 24px",
                      fontSize: "13.5px",
                      fontWeight: 700,
                      background:
                        "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "999px",
                      cursor: "pointer",
                    }}
                  >
                    공지 등록하기
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}

      {/* ===================== 4. 메인 홈 화면 ===================== */}
      {page === "home" && (
        <>
          {!isMobile && (
            <aside
              aria-label="섹션 이동"
              style={{
                position: "fixed",
                right: "28px",
                top: "50%",
                transform: "translateY(-50%)",
                zIndex: 50,
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                padding: "18px 16px",
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(12px)",
                borderRadius: "20px",
                border: "1px solid #C4D2F2",
                boxShadow: "0 8px 24px rgba(27, 46, 102, 0.1)",
              }}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      gap: "10px",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      padding: "4px 2px",
                      fontSize: isActive ? "15px" : "13px",
                      fontWeight: isActive ? 800 : 500,
                      color: isActive ? "#1B2E68" : "#6B80B8",
                      transition: "all 0.25s ease",
                    }}
                  >
                    <span>{item.label}</span>
                    <span
                      style={{
                        width: isActive ? "10px" : "6px",
                        height: isActive ? "10px" : "6px",
                        borderRadius: "999px",
                        backgroundColor: isActive ? "#4C389E" : "#B0C4EA",
                        transition: "all 0.25s ease",
                      }}
                    />
                  </button>
                );
              })}
            </aside>
          )}

          {/* 첫 화면 히어로 섹션 */}
          <div
            id="top"
            onMouseMove={handleHeroMouseMove}
            onMouseLeave={() => setMouseOffset({ x: 0, y: 0 })}
            style={{
              maxWidth: "1040px",
              margin: "0 auto",
              padding: isMobile ? "36px 20px 36px" : "72px 96px 56px 48px",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: isMobile ? "10px" : "16px",
                right: isMobile ? "-40px" : "100px",
                width: isMobile ? "240px" : "360px",
                height: isMobile ? "240px" : "360px",
                borderRadius: "999px",
                background:
                  "radial-gradient(circle, rgba(37, 99, 235, 0.28) 0%, rgba(94, 61, 184, 0.14) 50%, rgba(227, 236, 252, 0) 72%)",
                pointerEvents: "none",
                animation: "pulseGlow 5s ease-in-out infinite",
              }}
            />

            {!isMobile && (
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "44px",
                  right: "120px",
                  zIndex: 10,
                  pointerEvents: "none",
                  transform: `translate(${mouseOffset.x * -1.1}px, ${
                    mouseOffset.y * -1.1
                  }px)`,
                  transition: "transform 0.2s ease-out",
                }}
              >
                <div
                  style={{
                    animation:
                      "gearLaunchRight 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both, floatGuitar 4.4s ease-in-out 1.25s infinite",
                    background: "rgba(255, 255, 255, 0.92)",
                    backdropFilter: "blur(8px)",
                    border: "1px solid #BDD0F5",
                    borderRadius: "28px",
                    padding: "18px 22px",
                    boxShadow: "0 18px 36px rgba(27, 46, 102, 0.15)",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
                    <path
                      d="M49 9L55 15M44 14L50 20M36 22L48 10L54 16L42 28"
                      stroke="#1E3A8A"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M28 24C23 23 18 26 16 31C14 35 10 37 8 42C6 48 11 56 19 57C26 58 31 53 33 49C36 45 41 44 43 39C45 34 42 29 37 27L28 24Z"
                      fill="#ADC5F5"
                      stroke="#1E3A8A"
                      strokeWidth="3"
                    />
                    <circle cx="24" cy="41" r="4.5" fill="#1E3A8A" />
                    <path
                      d="M16 48L21 53"
                      stroke="#1E3A8A"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div>
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 800,
                        color: "#2C4696",
                        letterSpacing: "0.06em",
                      }}
                    >
                      LIVE SOUND
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 800,
                        color: "#1B2E68",
                      }}
                    >
                      BAND & SESSION
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!isMobile && (
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "178px",
                  right: "225px",
                  zIndex: 12,
                  pointerEvents: "none",
                  transform: `translate(${mouseOffset.x * 1.2}px, ${
                    mouseOffset.y * 1.2
                  }px)`,
                  transition: "transform 0.2s ease-out",
                }}
              >
                <div
                  style={{
                    animation:
                      "gearLaunchLeft 1.15s cubic-bezier(0.22, 1, 0.36, 1) 0.32s both, floatMic 4.8s ease-in-out 1.45s infinite",
                    background:
                      "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                    color: "#FFFFFF",
                    borderRadius: "24px",
                    padding: "16px 20px",
                    boxShadow: "0 18px 36px rgba(34, 62, 145, 0.28)",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <svg width="42" height="42" viewBox="0 0 64 64" fill="none">
                    <rect
                      x="24"
                      y="10"
                      width="16"
                      height="26"
                      rx="8"
                      fill="#DCE7FC"
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M17 28C17 36.2843 23.7157 43 32 43C40.2843 43 47 36.2843 47 28"
                      stroke="#FFFFFF"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M32 43V54M23 54H41"
                      stroke="#FFFFFF"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div>
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: 800,
                        marginBottom: "6px",
                      }}
                    >
                      VOCAL ON STAGE
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "flex-end",
                        gap: "4px",
                        height: "14px",
                      }}
                    >
                      {[0, 0.15, 0.3, 0.1, 0.25].map((delay, i) => (
                        <span
                          key={i}
                          style={{
                            width: "4px",
                            height: "12px",
                            borderRadius: "999px",
                            backgroundColor: "#DCE7FC",
                            animation: `soundWave 0.9s ease-in-out ${delay}s infinite`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <span
              style={{
                display: "inline-block",
                padding: "6px 14px",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.08em",
                backgroundColor: "#D4E0FA",
                color: "#22387A",
                borderRadius: "999px",
                animation:
                  "heroRise 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both",
              }}
            >
              2027 NEW MEMBER RECRUITING
            </span>

            <h1
              style={{
                fontSize: isMobile ? "34px" : "52px",
                lineHeight: 1.22,
                fontWeight: 800,
                margin: "18px 0 16px",
                letterSpacing: "-0.02em",
                color: "#1B2E68",
                position: "relative",
                zIndex: 5,
                wordBreak: "keep-all",
                animation:
                  "heroRise 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.16s both",
              }}
            >
              새벽소리에 오신걸 환영합니다.
            </h1>

            <p
              style={{
                fontSize: isMobile ? "16px" : "19px",
                fontWeight: 500,
                color: "#324A8F",
                marginBottom: "28px",
                animation:
                  "heroRise 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.26s both",
              }}
            >
              좋아하는 마음이 활동이 되는 곳
            </p>

            {isMobile && (
              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginBottom: "24px",
                  animation:
                    "heroRise 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both",
                }}
              >
                <div
                  style={{
                    flex: 1,
                    backgroundColor: "rgba(255, 255, 255, 0.92)",
                    border: "1px solid #BDD0F5",
                    borderRadius: "16px",
                    padding: "10px 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ fontSize: "18px" }}>🎸</span>
                  <div>
                    <div
                      style={{
                        fontSize: "10px",
                        fontWeight: 800,
                        color: "#2C4696",
                      }}
                    >
                      LIVE SOUND
                    </div>
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: 800,
                        color: "#1B2E68",
                      }}
                    >
                      BAND & SESSION
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    flex: 1,
                    background:
                      "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                    color: "#FFFFFF",
                    borderRadius: "16px",
                    padding: "10px 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ fontSize: "18px" }}>🎤</span>
                  <div>
                    <div
                      style={{
                        fontSize: "10px",
                        fontWeight: 800,
                        color: "#DCE7FC",
                      }}
                    >
                      ON STAGE
                    </div>
                    <div style={{ fontSize: "12px", fontWeight: 800 }}>
                      VOCAL LIVE
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: isMobile ? "32px" : "48px",
                animation:
                  "heroRise 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.36s both",
              }}
            >
              <button
                type="button"
                onClick={openApply}
                className="magic-btn"
                style={{
                  flex: isMobile ? "1 1 auto" : "none",
                  padding: isMobile ? "13px 20px" : "14px 24px",
                  fontSize: isMobile ? "14px" : "15px",
                  fontWeight: 700,
                  background:
                    "linear-gradient(135deg, #1E3A8A 0%, #4C389E 100%)",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "999px",
                  cursor: "pointer",
                }}
              >
                우리와 함께하기 →
              </button>
              <button
                type="button"
                onClick={openRule}
                className="magic-btn"
                style={{
                  flex: isMobile ? "1 1 auto" : "none",
                  padding: isMobile ? "13px 20px" : "14px 24px",
                  fontSize: isMobile ? "14px" : "15px",
                  fontWeight: 700,
                  backgroundColor: "rgba(255, 255, 255, 0.92)",
                  color: "#22387A",
                  border: "1px solid #B5C8EE",
                  borderRadius: "999px",
                  cursor: "pointer",
                }}
              >
                동아리 RULE 보기
              </button>
            </div>

            <div
              style={{
                width: "100%",
                borderRadius: isMobile ? "20px" : "24px",
                overflow: "hidden",
                border: "1px solid #C4D2F2",
                boxShadow: "0 16px 38px rgba(27, 46, 102, 0.15)",
                animation:
                  "heroRise 0.95s cubic-bezier(0.22, 1, 0.36, 1) 0.45s both",
                transform: isMobile
                  ? "none"
                  : `perspective(1000px) rotateY(${
                      mouseOffset.x * 0.12
                    }deg) rotateX(${mouseOffset.y * -0.12}deg)`,
                transition: "transform 0.25s ease-out",
              }}
            >
              <img
                src={clubPhoto}
                alt="새벽소리 대표 사진"
                style={{
                  width: "100%",
                  height: isMobile ? "240px" : "420px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </div>

          {/* 본문 스크롤 섹션들 */}
          <main
            style={{
              maxWidth: "1040px",
              margin: "0 auto",
              padding: isMobile ? "12px 20px 64px" : "24px 96px 80px 48px",
              display: "flex",
              flexDirection: "column",
              gap: isMobile ? "36px" : "72px",
            }}
          >
            {/* 1. 소개 섹션 */}
            <RevealSection id="intro">
              <div
                className="magic-card"
                style={{
                  background:
                    "linear-gradient(135deg, #162B6E 0%, #273B8C 52%, #4F389E 100%)",
                  color: "#FFFFFF",
                  borderRadius: isMobile ? "22px" : "28px",
                  padding: isMobile ? "32px 24px" : "56px 48px",
                  boxShadow: "0 18px 40px rgba(22, 43, 110, 0.24)",
                }}
              >
                <p
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: "#BED0FA",
                    marginBottom: "12px",
                  }}
                >
                  ABOUT US
                </p>
                <h2
                  style={{
                    fontSize: isMobile ? "26px" : "38px",
                    fontWeight: 800,
                    lineHeight: 1.32,
                    marginBottom: "14px",
                    color: "#FFFFFF",
                    wordBreak: "keep-all",
                  }}
                >
                  대찬혁이 지배한다.
                  <br />
                  말대꾸 말대꾸 말대꾸!!
                </h2>
                <p
                  style={{
                    fontSize: isMobile ? "14px" : "16px",
                    color: "#DCE7FC",
                    marginBottom: "22px",
                    lineHeight: 1.6,
                  }}
                >
                  IT융합대학의 음악을 사랑하는 사람들이 모인 동아리 입니다
                </p>

                <div style={{ marginBottom: isMobile ? "26px" : "36px" }}>
                  <button
                    type="button"
                    onClick={openAbout}
                    className="magic-btn"
                    style={{
                      padding: "11px 20px",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#1B2E68",
                      backgroundColor: "#FFFFFF",
                      border: "none",
                      borderRadius: "999px",
                      cursor: "pointer",
                    }}
                  >
                    동아리 소개 자세히 보기 →
                  </button>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
                    gap: isMobile ? "18px" : "24px",
                    borderTop: "1px solid rgba(255, 255, 255, 0.2)",
                    paddingTop: "24px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: isMobile ? "26px" : "32px",
                        fontWeight: 800,
                      }}
                    >
                      12+
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: "#BED0FA",
                        marginTop: "4px",
                      }}
                    >
                      이번 학기 프로젝트
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: isMobile ? "26px" : "32px",
                        fontWeight: 800,
                      }}
                    >
                      45
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: "#BED0FA",
                        marginTop: "4px",
                      }}
                    >
                      함께하는 멤버
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: isMobile ? "26px" : "32px",
                        fontWeight: 800,
                      }}
                    >
                      매주 목요일
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: "#BED0FA",
                        marginTop: "4px",
                      }}
                    >
                      동아리 정기모임
                    </div>
                  </div>
                </div>
              </div>
            </RevealSection>

            {/* 2. 소식 섹션 */}
            <RevealSection id="news">
              <div
                className="magic-card"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.94)",
                  borderRadius: isMobile ? "22px" : "28px",
                  padding: isMobile ? "28px 22px" : "48px",
                  border: "1px solid #C4D2F2",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: isMobile ? "column" : "row",
                    justifyContent: "space-between",
                    alignItems: isMobile ? "flex-start" : "flex-end",
                    gap: "6px",
                    marginBottom: "24px",
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        color: "#2C4696",
                      }}
                    >
                      NOTICE
                    </span>
                    <h2
                      style={{
                        fontSize: isMobile ? "24px" : "32px",
                        fontWeight: 800,
                        marginTop: "6px",
                        color: "#1B2E68",
                      }}
                    >
                      요즘 새벽소리에서는
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => openMemberArea("notice")}
                    style={{
                      background: "transparent",
                      border: "none",
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "#2C4696",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    모든 공지는 회원 공간에서 확인 →
                  </button>
                </div>

                {[
                  {
                    num: "01",
                    title: "2027 신입 회원 모집",
                    desc: "새벽소리와 함께할 신입 회원을 기다립니다.",
                    date: "3월 10일 ( )",
                  },
                  {
                    num: "02",
                    title: "18번째 정기공연 찬란",
                    desc: "새벽소리 18번째 정기공연 찬란을 보헤미안 극장에서 잘 마쳤습니다",
                    date: "11월 7일 (토)",
                  },
                  {
                    num: "03",
                    title: "새벽소리 겨울 야유회",
                    desc: "새벽소리에서 가는 2026 마지막 야유회 즐길준비 되셨나요~??",
                    date: "12월 28~29일 (월,화)",
                  },
                ].map((item, idx) => (
                  <div
                    key={item.num}
                    style={{
                      display: "flex",
                      flexDirection: isMobile ? "column" : "row",
                      justifyContent: "space-between",
                      alignItems: isMobile ? "flex-start" : "center",
                      padding: "20px 0",
                      borderTop: "1px solid #DCE5F8",
                      borderBottom: idx === 2 ? "1px solid #DCE5F8" : "none",
                      gap: isMobile ? "10px" : "20px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: isMobile ? "12px" : "20px",
                        alignItems: "flex-start",
                        flex: 1,
                        textAlign: "left",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "14px",
                          fontWeight: 800,
                          color: "#2C4696",
                          paddingTop: "2px",
                          flexShrink: 0,
                        }}
                      >
                        {item.num}
                      </span>
                      <div style={{ width: "100%", textAlign: "left" }}>
                        <div
                          style={{
                            fontSize: isMobile ? "16px" : "18px",
                            fontWeight: 700,
                            color: "#1B2E68",
                            marginBottom: "6px",
                            textAlign: "left",
                          }}
                        >
                          {item.title}
                        </div>
                        <div
                          style={{
                            fontSize: isMobile ? "13px" : "14px",
                            color: "#3F5494",
                            lineHeight: 1.5,
                            textAlign: "left",
                            wordBreak: "keep-all",
                          }}
                        >
                          {item.desc}
                        </div>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: "12px",
                        color: "#5E73AD",
                        whiteSpace: "nowrap",
                        paddingLeft: isMobile ? "28px" : "0",
                        flexShrink: 0,
                      }}
                    >
                      {item.date}
                    </span>
                  </div>
                ))}
              </div>
            </RevealSection>

            {/* 3. 일정 섹션 */}
            <RevealSection id="schedule">
              <div
                style={{
                  background:
                    "linear-gradient(135deg, #D1E1FA 0%, #DCE0F9 100%)",
                  borderRadius: isMobile ? "22px" : "28px",
                  padding: isMobile ? "28px 22px" : "48px",
                  border: "1px solid #BDD0F5",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: "#2C4696",
                  }}
                >
                  SCHEDULE
                </span>
                <h2
                  style={{
                    fontSize: isMobile ? "24px" : "32px",
                    fontWeight: 800,
                    margin: "6px 0 22px",
                    color: "#1B2E68",
                  }}
                >
                  주요일정
                </h2>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
                    gap: "14px",
                  }}
                >
                  {[
                    {
                      date: "11월 7일",
                      title: "18번째 정기공연",
                      place: "보헤미안 극장",
                    },
                    {
                      date: "11월 20일",
                      title: "flexible과 함께한 공연",
                      place: "동명동 sound",
                    },
                    {
                      date: "12월 28~29일",
                      title: "겨울 야유회",
                      place: "순천?",
                    },
                  ].map((sched) => (
                    <div
                      key={sched.title}
                      className="magic-card"
                      style={{
                        backgroundColor: "rgba(255, 255, 255, 0.94)",
                        borderRadius: "18px",
                        padding: "20px",
                        border: "1px solid #C4D2F2",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "#22387A",
                          backgroundColor: "#DCE7FC",
                          padding: "4px 10px",
                          borderRadius: "999px",
                          marginBottom: "10px",
                        }}
                      >
                        {sched.date}
                      </span>
                      <div
                        style={{
                          fontSize: "16px",
                          fontWeight: 700,
                          color: "#1B2E68",
                          marginBottom: "6px",
                        }}
                      >
                        {sched.title}
                      </div>
                      <p
                        style={{
                          fontSize: "13px",
                          color: "#4B619E",
                          margin: 0,
                        }}
                      >
                        {sched.place}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </RevealSection>

            {/* 4. 사진 섹션 + 인스타그램 & 유튜브 링크 연결 */}
            <RevealSection id="gallery">
              <div
                className="magic-card"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.94)",
                  borderRadius: isMobile ? "22px" : "28px",
                  padding: isMobile ? "28px 22px" : "48px",
                  border: "1px solid #C4D2F2",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: isMobile ? "column" : "row",
                    justifyContent: "space-between",
                    alignItems: isMobile ? "flex-start" : "flex-end",
                    gap: "10px",
                    marginBottom: "22px",
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        color: "#2C4696",
                      }}
                    >
                      OUR MOMENTS
                    </span>
                    <h2
                      style={{
                        fontSize: isMobile ? "24px" : "32px",
                        fontWeight: 800,
                        marginTop: "6px",
                        color: "#1B2E68",
                      }}
                    >
                      우리가 함께한 순간
                    </h2>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "14px",
                      alignItems: "center",
                    }}
                  >
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "#22387A",
                        textDecoration: "none",
                      }}
                    >
                      <InstagramIcon size={15} />
                      <span>@daybreak_sound ↗</span>
                    </a>
                    <a
                      href={YOUTUBE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "#22387A",
                        textDecoration: "none",
                      }}
                    >
                      <YoutubeIcon size={15} />
                      <span>@Chanhyeok_ss ↗</span>
                    </a>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "2fr 1fr",
                    gap: "16px",
                  }}
                >
                  <div style={{ borderRadius: "18px", overflow: "hidden" }}>
                    <img
                      src={clubPhoto}
                      alt="함께한 순간 1"
                      style={{
                        width: "100%",
                        height: isMobile ? "220px" : "340px",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      borderRadius: "18px",
                      background:
                        "linear-gradient(155deg, #1E3A8A 0%, #3B49C8 55%, #6B46C1 100%)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: "20px",
                      padding: "24px",
                      color: "#FFFFFF",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                      }}
                    >
                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          backgroundColor: "rgba(255, 255, 255, 0.18)",
                          color: "#FFFFFF",
                          padding: "7px 12px",
                          borderRadius: "999px",
                          fontSize: "12px",
                          fontWeight: 700,
                          textDecoration: "none",
                        }}
                      >
                        <InstagramIcon size={14} />
                        <span>Instagram</span>
                      </a>
                      <a
                        href={YOUTUBE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          backgroundColor: "rgba(255, 255, 255, 0.18)",
                          color: "#FFFFFF",
                          padding: "7px 12px",
                          borderRadius: "999px",
                          fontSize: "12px",
                          fontWeight: 700,
                          textDecoration: "none",
                        }}
                      >
                        <YoutubeIcon size={14} />
                        <span>YouTube</span>
                      </a>
                    </div>

                    <div>
                      <div
                        style={{
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "#BED0FA",
                          marginBottom: "6px",
                        }}
                      >
                        2026 ARCHIVE
                      </div>
                      <div
                        style={{
                          fontSize: "17px",
                          fontWeight: 800,
                          lineHeight: 1.4,
                          marginBottom: "10px",
                        }}
                      >
                        연습실의 밤부터
                        <br />
                        무대 위의 순간까지
                      </div>
                      <a
                        href={YOUTUBE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: "13px",
                          fontWeight: 700,
                          color: "#DCE7FC",
                          textDecoration: "none",
                        }}
                      >
                        공식 유튜브 영상 보러가기 →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </RevealSection>
          </main>

          {/* 하단 푸터 */}
          <footer
            style={{
              maxWidth: "1040px",
              margin: "0 auto",
              padding: isMobile ? "24px 20px 44px" : "28px 96px 56px 48px",
              borderTop: "1px solid #C4D2F2",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              fontSize: "12px",
              color: "#4B619E",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: isMobile ? "column" : "row",
                justifyContent: "space-between",
                alignItems: isMobile ? "flex-start" : "center",
                gap: "8px",
              }}
            >
              <div>
                <strong
                  style={{
                    color: "#1B2E68",
                    fontSize: "13px",
                  }}
                >
                  새벽소리.
                </strong>{" "}
                — IT융합대학 4층 4208호
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "14px",
                  alignItems: "center",
                }}
              >
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#22387A",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  <InstagramIcon size={14} />
                  <span>@daybreak_sound</span>
                </a>
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    color: "#22387A",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  <YoutubeIcon size={14} />
                  <span>youtube.com/@Chanhyeok_ss</span>
                </a>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: isMobile ? "4px 12px" : "4px 18px",
                fontSize: "11.5px",
                color: "#576EA8",
                lineHeight: 1.6,
              }}
            >
              <span>문의 · 회장 정찬혁 010-3328-7002</span>
              <span>부회장 오창효 010-7200-5074</span>
              <span>총무 김나연 010-7610-5351</span>
            </div>

            <div style={{ fontSize: "11px", color: "#687FB8" }}>
              궁금한 점이나 가입 문의는 언제든 편하게 연락 주세요!
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
