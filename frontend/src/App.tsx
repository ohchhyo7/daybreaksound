import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import clubPhoto from "./assets/db-cp.jpg";
import clubLogoNk from "./assets/db-logonk.png";

type SectionId = "intro" | "news" | "schedule" | "gallery";
type PageView =
  | "home"
  | "about"
  | "rule"
  | "songs"
  | "apply"
  | "login"
  | "member";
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

interface SongRequestItem {
  id: string;
  title: string;
  artist: string;
  requester: string;
  reason: string;
  likes: number;
  createdAt: string;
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

const POSITIONS = ["기타", "보컬", "퍼커션", "신디", "베이스"] as const;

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

const INITIAL_SONGS: SongRequestItem[] = [
  {
    id: "song-1",
    title: "한 페이지가 될 수 있게",
    artist: "DAY6 (데이식스)",
    requester: "IT융합대 학우",
    reason: "정기공연 오프닝이나 엔딩으로 다 같이 떼창하면 진짜 신날 것 같아요!",
    likes: 14,
    createdAt: "2026.11.24",
  },
  {
    id: "song-2",
    title: "사건의 지평선",
    artist: "윤하",
    requester: "새벽소리 팬",
    reason: "밴드 사운드로 들으면 전율 돋을 것 같아서 신청합니다.",
    likes: 11,
    createdAt: "2026.11.27",
  },
  {
    id: "song-3",
    title: "Antifreeze",
    artist: "검정치마",
    requester: "인공지능공학 26",
    reason: "새벽소리 특유의 감성적인 보컬이랑 너무 잘 어울릴 곡이에요.",
    likes: 8,
    createdAt: "2026.11.30",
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
      strokeWidth="2"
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
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      style={{
        scrollMarginTop: "88px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(18px)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
      }}
    >
      {children}
    </section>
  );
}

const inputStyle = {
  width: "100%",
  boxSizing: "border-box" as const,
  padding: "12px 14px",
  fontSize: "14px",
  color: "#111827",
  backgroundColor: "#FFFFFF",
  border: "1px solid #D1D5DB",
  borderRadius: "10px",
  outline: "none",
  fontFamily: UNIFIED_FONT,
};

const labelStyle = {
  display: "block",
  fontSize: "13px",
  fontWeight: 700,
  color: "#1F2937",
  marginBottom: "6px",
  fontFamily: UNIFIED_FONT,
};

export default function App() {
  const [page, setPage] = useState<PageView>("home");
  const [memberTab, setMemberTab] = useState<MemberTab>("roster");
  const [activeSection, setActiveSection] = useState<SectionId>("intro");
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );

  // 정기공연 추천곡 상태 (로그인 없이 누구나 열람/등록/추천 가능)
  const [songRequests, setSongRequests] = useState<SongRequestItem[]>(() => {
    try {
      const saved = localStorage.getItem("daybreak_song_requests");
      return saved ? JSON.parse(saved) : INITIAL_SONGS;
    } catch {
      return INITIAL_SONGS;
    }
  });
  const [likedSongIds, setLikedSongIds] = useState<string[]>([]);
  const [songForm, setSongForm] = useState({
    title: "",
    artist: "",
    requester: "",
    reason: "",
  });
  const [songSubmittedMsg, setSongSubmittedMsg] = useState(false);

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

  // 신입 지원 폼 상태
  const [applyForm, setApplyForm] = useState({
    name: "",
    email: "",
    phone: "",
    major: "",
    studentId: "",
    positions: [] as string[],
    experience: "",
    interviewTime: "",
    motivation: "",
  });
  const [applyError, setApplyError] = useState("");
  const [applySubmitted, setApplySubmitted] = useState(false);

  const [loginForm, setLoginForm] = useState({
    username: "",
    password: "",
  });
  const [loginMessage, setLoginMessage] = useState("");

  useEffect(() => {
    if (page !== "home") return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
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

  const goHome = () => {
    setPage("home");
    setApplySubmitted(false);
    setApplyError("");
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

  const openSongs = () => {
    setSongSubmittedMsg(false);
    setPage("songs");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openApply = () => {
    setApplySubmitted(false);
    setApplyError("");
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

  const togglePosition = (pos: string) => {
    setApplyError("");
    setApplyForm((prev) => ({
      ...prev,
      positions: prev.positions.includes(pos)
        ? prev.positions.filter((p) => p !== pos)
        : [...prev.positions, pos],
    }));
  };

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (applyForm.positions.length === 0) {
      setApplyError("지원 분야를 최소 1개 이상 선택해 주세요.");
      return;
    }
    setApplyError("");
    setApplySubmitted(true);
  };

  const handleSongSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!songForm.title.trim() || !songForm.artist.trim()) return;

    const today = new Date();
    const formattedDate = `${today.getFullYear()}.${String(
      today.getMonth() + 1
    ).padStart(2, "0")}.${String(today.getDate()).padStart(2, "0")}`;

    const newItem: SongRequestItem = {
      id: `song-${Date.now()}`,
      title: songForm.title.trim(),
      artist: songForm.artist.trim(),
      requester: songForm.requester.trim() || "익명의 학우",
      reason:
        songForm.reason.trim() || "정기공연 무대에서 꼭 듣고 싶은 곡입니다!",
      likes: 1,
      createdAt: formattedDate,
    };

    const updated = [newItem, ...songRequests];
    setSongRequests(updated);
    localStorage.setItem("daybreak_song_requests", JSON.stringify(updated));
    setLikedSongIds((prev) => [...prev, newItem.id]);
    setSongForm({ title: "", artist: "", requester: "", reason: "" });
    setSongSubmittedMsg(true);
  };

  const handleLikeSong = (id: string) => {
    const alreadyLiked = likedSongIds.includes(id);
    const updated = songRequests.map((song) =>
      song.id === id
        ? { ...song, likes: alreadyLiked ? song.likes - 1 : song.likes + 1 }
        : song
    );
    setSongRequests(updated);
    localStorage.setItem("daybreak_song_requests", JSON.stringify(updated));
    setLikedSongIds((prev) =>
      alreadyLiked ? prev.filter((item) => item !== id) : [...prev, id]
    );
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
        backgroundColor: "#FAF9F6",
        color: "#111827",
        fontFamily: UNIFIED_FONT,
        textAlign: "left",
        overflowX: "hidden",
      }}
    >
      <style>{`
        *, *::before, *::after {
          font-family: ${UNIFIED_FONT};
        }

        input::placeholder,
        textarea::placeholder {
          color: #9CA3AF;
        }

        input:focus,
        textarea:focus,
        select:focus {
          border-color: #111827 !important;
        }

        .clean-card {
          transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .clean-card:hover {
          border-color: #9CA3AF;
        }

        .clean-btn {
          transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease, opacity 0.18s ease;
        }
        .clean-btn:hover {
          opacity: 0.9;
        }
      `}</style>

      {/* 상단 네비게이션 바 */}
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
          padding: isMobile ? "12px 16px" : "14px 48px",
          backgroundColor: "rgba(250, 249, 246, 0.94)",
          backdropFilter: "blur(8px)",
          borderBottom: "1px solid #E5E7EB",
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
              height: isMobile ? "30px" : "36px",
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
            gap: isMobile ? "5px" : "8px",
            alignItems: "center",
          }}
        >
          <button
            type="button"
            onClick={openAbout}
            className="clean-btn"
            style={{
              padding: isMobile ? "6px 9px" : "7px 12px",
              fontSize: isMobile ? "11.5px" : "13px",
              fontWeight: 600,
              color: page === "about" ? "#FFFFFF" : "#374151",
              backgroundColor: page === "about" ? "#111827" : "transparent",
              border: "1px solid transparent",
              borderRadius: "8px",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {isMobile ? "소개" : "동아리 소개"}
          </button>

          <button
            type="button"
            onClick={openSongs}
            className="clean-btn"
            style={{
              padding: isMobile ? "6px 9px" : "7px 12px",
              fontSize: isMobile ? "11.5px" : "13px",
              fontWeight: 600,
              color: page === "songs" ? "#FFFFFF" : "#B45309",
              backgroundColor: page === "songs" ? "#111827" : "#FEF3C7",
              border:
                page === "songs" ? "1px solid #111827" : "1px solid #FDE68A",
              borderRadius: "8px",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {isMobile ? "추천곡" : "정기공연 추천곡"}
          </button>

          <button
            type="button"
            onClick={openRule}
            className="clean-btn"
            style={{
              padding: isMobile ? "6px 9px" : "7px 12px",
              fontSize: isMobile ? "11.5px" : "13px",
              fontWeight: 600,
              color: page === "rule" ? "#FFFFFF" : "#374151",
              backgroundColor: page === "rule" ? "#111827" : "transparent",
              border: "1px solid transparent",
              borderRadius: "8px",
              cursor: "pointer",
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
            className="clean-btn"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "30px",
              height: "30px",
              color: "#374151",
              backgroundColor: "#FFFFFF",
              border: "1px solid #E5E7EB",
              borderRadius: "8px",
              textDecoration: "none",
            }}
          >
            <InstagramIcon size={14} />
          </a>

          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="새벽소리 유튜브"
            title="YouTube"
            className="clean-btn"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "30px",
              height: "30px",
              color: "#374151",
              backgroundColor: "#FFFFFF",
              border: "1px solid #E5E7EB",
              borderRadius: "8px",
              textDecoration: "none",
            }}
          >
            <YoutubeIcon size={14} />
          </a>

          {currentUser ? (
            <>
              <button
                type="button"
                onClick={() => openMemberArea("roster")}
                className="clean-btn"
                style={{
                  padding: isMobile ? "6px 10px" : "7px 13px",
                  fontSize: isMobile ? "11.5px" : "13px",
                  fontWeight: 700,
                  backgroundColor: "#111827",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {isMobile ? "회원 공간" : `회원 공간 (${currentUser.name})`}
              </button>

              <button
                type="button"
                onClick={handleLogout}
                style={{
                  padding: isMobile ? "6px 6px" : "7px 9px",
                  fontSize: isMobile ? "11.5px" : "12.5px",
                  fontWeight: 600,
                  color: "#6B7280",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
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
                className="clean-btn"
                style={{
                  padding: isMobile ? "6px 9px" : "7px 12px",
                  fontSize: isMobile ? "11.5px" : "13px",
                  fontWeight: 600,
                  color: page === "login" ? "#111827" : "#4B5563",
                  backgroundColor: page === "login" ? "#F3F4F6" : "transparent",
                  border: "1px solid #E5E7EB",
                  borderRadius: "8px",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {isMobile ? "로그인" : "회원 로그인"}
              </button>

              <button
                type="button"
                onClick={openApply}
                className="clean-btn"
                style={{
                  padding: isMobile ? "6px 11px" : "7px 14px",
                  fontSize: isMobile ? "11.5px" : "13px",
                  fontWeight: 700,
                  backgroundColor: "#111827",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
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
            maxWidth: "860px",
            margin: "0 auto",
            padding: isMobile ? "28px 20px 80px" : "52px 32px 100px",
          }}
        >
          <button
            type="button"
            onClick={goHome}
            style={{
              background: "transparent",
              border: "none",
              color: "#4B5563",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              padding: 0,
              marginBottom: "20px",
            }}
          >
            ← 홈으로 돌아가기
          </button>

          <div
            style={{
              backgroundColor: "#111827",
              color: "#FFFFFF",
              borderRadius: "16px",
              padding: isMobile ? "28px 22px" : "44px 40px",
              marginBottom: "24px",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "4px 10px",
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                backgroundColor: "rgba(255, 255, 255, 0.12)",
                color: "#FDE68A",
                borderRadius: "6px",
                marginBottom: "14px",
              }}
            >
              SINCE 1988 · CHOSUN UNIV. IT CONVERGENCE
            </div>

            <h1
              style={{
                fontSize: isMobile ? "24px" : "34px",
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
                borderTop: "1px solid rgba(255, 255, 255, 0.15)",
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
                    backgroundColor: "rgba(255, 255, 255, 0.06)",
                    borderRadius: "10px",
                    padding: "12px 14px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#9CA3AF",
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
              gap: "16px",
            }}
          >
            <div
              className="clean-card"
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "14px",
                padding: isMobile ? "24px 20px" : "32px 34px",
                border: "1px solid #E5E7EB",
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
                    width: "26px",
                    height: "26px",
                    borderRadius: "6px",
                    backgroundColor: "#111827",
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
                    fontSize: isMobile ? "19px" : "22px",
                    fontWeight: 800,
                    color: "#111827",
                    margin: 0,
                  }}
                >
                  우리의 역사와 발자취
                </h2>
              </div>

              <p
                style={{
                  fontSize: isMobile ? "14px" : "15px",
                  color: "#374151",
                  lineHeight: 1.8,
                  margin: "0 0 12px",
                  wordBreak: "keep-all",
                }}
              >
                새벽소리는 1980년대 초반, 음악을 사랑하는 학우들의 자발적인 모임으로 첫발을 내디뎠습니다. 이후 탄탄한 체계를 갖추며 1988년 공식 창립되어 현재 38기에 이르기까지, 조선대학교 단과대 밴드 동아리 중 가장 오랜 역사와 전통을 이어오고 있습니다.
              </p>

              <p
                style={{
                  fontSize: isMobile ? "14px" : "15px",
                  color: "#374151",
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
                      padding: "5px 11px",
                      fontSize: "12px",
                      fontWeight: 600,
                      borderRadius: "6px",
                      backgroundColor: "#F3F4F6",
                      color: "#374151",
                    }}
                  >
                    #{major}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="clean-card"
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "14px",
                padding: isMobile ? "24px 20px" : "32px 34px",
                border: "1px solid #E5E7EB",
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
                    width: "26px",
                    height: "26px",
                    borderRadius: "6px",
                    backgroundColor: "#111827",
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
                    fontSize: isMobile ? "19px" : "22px",
                    fontWeight: 800,
                    color: "#111827",
                    margin: 0,
                  }}
                >
                  이름에 담긴 이야기
                </h2>
              </div>

              <p
                style={{
                  fontSize: isMobile ? "14px" : "15px",
                  color: "#374151",
                  lineHeight: 1.8,
                  margin: 0,
                  wordBreak: "keep-all",
                }}
              >
                &apos;새벽소리&apos;라는 이름에는 여러 흥미로운 유래가 전해집니다. 1980년대 광주와 1988년이라는 시대적 배경 속에서 &apos;어둠을 걷어내고 새벽을 깨우는 소리&apos;라는 깊은 의미를 담았다는 이야기부터, 선배들이 직관적이고 담백하게 지었다는 유쾌한 비화까지—그 모든 이야기가 모여 지금의 새벽소리를 만들었습니다.
              </p>
            </div>

            <div
              className="clean-card"
              style={{
                backgroundColor: "#FFFFFF",
                borderRadius: "14px",
                padding: isMobile ? "24px 20px" : "32px 34px",
                border: "1px solid #E5E7EB",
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
                    width: "26px",
                    height: "26px",
                    borderRadius: "6px",
                    backgroundColor: "#111827",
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
                    fontSize: isMobile ? "19px" : "22px",
                    fontWeight: 800,
                    color: "#111827",
                    margin: 0,
                  }}
                >
                  우리의 무대와 음악
                </h2>
              </div>

              <p
                style={{
                  fontSize: isMobile ? "14px" : "15px",
                  color: "#374151",
                  lineHeight: 1.8,
                  margin: "0 0 12px",
                  wordBreak: "keep-all",
                }}
              >
                2008년 첫 정기공연을 시작으로 올해 제18회 정기공연을 성공적으로 마치며 매년 뜨거운 무대를 선보이고 있습니다.
              </p>

              <p
                style={{
                  fontSize: isMobile ? "14px" : "15px",
                  color: "#374151",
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
                      padding: "6px 12px",
                      fontSize: "12px",
                      fontWeight: 700,
                      borderRadius: "6px",
                      backgroundColor: "#FEF3C7",
                      color: "#92400E",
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
              marginTop: "24px",
              backgroundColor: "#FFFFFF",
              border: "1px solid #E5E7EB",
              borderRadius: "14px",
              padding: isMobile ? "22px 20px" : "26px 32px",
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
                  fontSize: isMobile ? "17px" : "19px",
                  fontWeight: 800,
                  color: "#111827",
                  marginBottom: "4px",
                }}
              >
                새벽소리의 새로운 울림을 함께 채워갈 주인공을 기다립니다
              </div>
              <div
                style={{
                  fontSize: "13.5px",
                  color: "#4B5563",
                }}
              >
                IT융합대학 학우라면 악기를 처음 다뤄보더라도 언제든 환영합니다!
              </div>
            </div>
            <button
              type="button"
              onClick={openApply}
              className="clean-btn"
              style={{
                padding: "12px 22px",
                fontSize: "14px",
                fontWeight: 700,
                backgroundColor: "#111827",
                color: "#FFFFFF",
                border: "none",
                borderRadius: "8px",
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
            padding: isMobile ? "28px 20px 80px" : "52px 32px 100px",
          }}
        >
          <button
            type="button"
            onClick={goHome}
            style={{
              background: "transparent",
              border: "none",
              color: "#4B5563",
              fontSize: "13px",
              fontWeight: 600,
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
              padding: "4px 10px",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              backgroundColor: "#F3F4F6",
              color: "#374151",
              borderRadius: "6px",
              marginBottom: "12px",
            }}
          >
            2026 DAYBREAK SOUND RULE
          </div>

          <h1
            style={{
              fontSize: isMobile ? "28px" : "40px",
              fontWeight: 800,
              lineHeight: 1.25,
              color: "#111827",
              margin: "0 0 10px",
              letterSpacing: "-0.02em",
            }}
          >
            &lt;2026년 새벽소리 RULE&gt;
          </h1>

          <p
            style={{
              fontSize: isMobile ? "14px" : "15px",
              color: "#4B5563",
              margin: "0 0 28px",
              lineHeight: 1.6,
            }}
          >
            즐겁고 건강한 동방 생활을 위해 새벽소리 부원 모두가 함께 지키는 약속입니다.
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {CLUB_RULES.map((rule) => (
              <div
                key={rule.num}
                className="clean-card"
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "12px",
                  padding: isMobile ? "18px 20px" : "22px 26px",
                  border: rule.important
                    ? "1.5px solid #D97706"
                    : "1px solid #E5E7EB",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "6px",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "26px",
                      height: "26px",
                      borderRadius: "6px",
                      backgroundColor: rule.important ? "#D97706" : "#111827",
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
                      fontSize: isMobile ? "16px" : "19px",
                      fontWeight: 800,
                      color: "#111827",
                      margin: 0,
                      lineHeight: 1.35,
                    }}
                  >
                    {rule.title}
                  </h2>

                  {rule.important && (
                    <span
                      style={{
                        padding: "3px 9px",
                        fontSize: "11px",
                        fontWeight: 800,
                        borderRadius: "6px",
                        backgroundColor: "#FEF2F2",
                        color: "#DC2626",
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
                    paddingLeft: "38px",
                    fontSize: isMobile ? "13px" : "14px",
                    fontWeight: 500,
                    color: "#4B5563",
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

      {/* ===================== 0-C. 정기공연 노래 추천 화면 (비로그인 공개) ===================== */}
      {page === "songs" && (
        <div
          style={{
            maxWidth: "860px",
            margin: "0 auto",
            padding: isMobile ? "28px 20px 80px" : "52px 32px 100px",
          }}
        >
          <button
            type="button"
            onClick={goHome}
            style={{
              background: "transparent",
              border: "none",
              color: "#4B5563",
              fontSize: "13px",
              fontWeight: 600,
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
              padding: "4px 10px",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              backgroundColor: "#FEF3C7",
              color: "#92400E",
              borderRadius: "6px",
              marginBottom: "10px",
            }}
          >
            SETLIST SUGGESTION
          </div>

          <h1
            style={{
              fontSize: isMobile ? "28px" : "40px",
              fontWeight: 800,
              lineHeight: 1.25,
              color: "#111827",
              margin: "0 0 10px",
              letterSpacing: "-0.02em",
              wordBreak: "keep-all",
            }}
          >
            정기공연 때 듣고 싶은 노래를 추천해 주세요
          </h1>

          <p
            style={{
              fontSize: isMobile ? "14px" : "15px",
              color: "#4B5563",
              margin: "0 0 28px",
              lineHeight: 1.6,
              wordBreak: "keep-all",
            }}
          >
            로그인 없이 누구나 자유롭게 신청곡을 남길 수 있습니다. 여러분이 추천해 주신 곡은 다음 정기공연 선곡 회의에 적극 반영됩니다!
          </p>

          {/* 노래 추천 작성 폼 */}
          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "14px",
              padding: isMobile ? "22px 18px" : "30px 32px",
              border: "1px solid #E5E7EB",
              marginBottom: "28px",
            }}
          >
            <h2
              style={{
                fontSize: "18px",
                fontWeight: 800,
                color: "#111827",
                margin: "0 0 16px",
              }}
            >
              신청곡 남기기
            </h2>

            <form onSubmit={handleSongSubmit}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                  gap: "14px",
                  marginBottom: "14px",
                }}
              >
                <div>
                  <label style={labelStyle}>곡 제목 *</label>
                  <input
                    type="text"
                    required
                    placeholder="예: 한 페이지가 될 수 있게"
                    value={songForm.title}
                    onChange={(e) => {
                      setSongSubmittedMsg(false);
                      setSongForm({ ...songForm, title: e.target.value });
                    }}
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>아티스트 (가수/밴드) *</label>
                  <input
                    type="text"
                    required
                    placeholder="예: DAY6"
                    value={songForm.artist}
                    onChange={(e) => {
                      setSongSubmittedMsg(false);
                      setSongForm({ ...songForm, artist: e.target.value });
                    }}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: isMobile ? "1fr" : "1fr 2fr",
                  gap: "14px",
                  marginBottom: "18px",
                }}
              >
                <div>
                  <label style={labelStyle}>추천인 (닉네임/학과)</label>
                  <input
                    type="text"
                    placeholder="예: 컴공 26학번"
                    value={songForm.requester}
                    onChange={(e) =>
                      setSongForm({ ...songForm, requester: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={labelStyle}>추천 이유 한마디</label>
                  <input
                    type="text"
                    placeholder="이 곡을 정기공연에서 듣고 싶은 이유를 적어주세요!"
                    value={songForm.reason}
                    onChange={(e) =>
                      setSongForm({ ...songForm, reason: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                {songSubmittedMsg ? (
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#059669",
                    }}
                  >
                    ✓ 추천곡이 등록되었습니다! 아래 목록에서 바로 확인하실 수 있어요.
                  </span>
                ) : (
                  <span style={{ fontSize: "12.5px", color: "#6B7280" }}>
                    마음에 드는 다른 분의 추천곡에 공감을 눌러주세요.
                  </span>
                )}

                <button
                  type="submit"
                  className="clean-btn"
                  style={{
                    width: isMobile ? "100%" : "auto",
                    padding: "12px 24px",
                    fontSize: "14px",
                    fontWeight: 700,
                    backgroundColor: "#111827",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  노래 추천하기
                </button>
              </div>
            </form>
          </div>

          {/* 추천된 곡 리스트 */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "14px",
              }}
            >
              <h2
                style={{
                  fontSize: "18px",
                  fontWeight: 800,
                  color: "#111827",
                  margin: 0,
                }}
              >
                현재 추천된 곡 ({songRequests.length}곡)
              </h2>
              <span style={{ fontSize: "12px", color: "#6B7280" }}>
                공감순 정렬
              </span>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {[...songRequests]
                .sort((a, b) => b.likes - a.likes)
                .map((song) => {
                  const isLiked = likedSongIds.includes(song.id);
                  return (
                    <div
                      key={song.id}
                      className="clean-card"
                      style={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: "12px",
                        padding: isMobile ? "18px" : "20px 24px",
                        border: "1px solid #E5E7EB",
                        display: "flex",
                        flexDirection: isMobile ? "column" : "row",
                        justifyContent: "space-between",
                        alignItems: isMobile ? "flex-start" : "center",
                        gap: "14px",
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "baseline",
                            gap: "8px",
                            marginBottom: "6px",
                          }}
                        >
                          <span
                            style={{
                              fontSize: "17px",
                              fontWeight: 800,
                              color: "#111827",
                            }}
                          >
                            {song.title}
                          </span>
                          <span
                            style={{
                              fontSize: "13.5px",
                              fontWeight: 600,
                              color: "#D97706",
                            }}
                          >
                            {song.artist}
                          </span>
                        </div>
                        <p
                          style={{
                            fontSize: "13.5px",
                            color: "#374151",
                            margin: "0 0 8px",
                            lineHeight: 1.5,
                            wordBreak: "keep-all",
                          }}
                        >
                          {song.reason}
                        </p>
                        <div
                          style={{
                            fontSize: "12px",
                            color: "#6B7280",
                          }}
                        >
                          추천인: {song.requester} · {song.createdAt}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleLikeSong(song.id)}
                        className="clean-btn"
                        style={{
                          padding: "8px 14px",
                          fontSize: "13px",
                          fontWeight: 700,
                          borderRadius: "8px",
                          border: isLiked
                            ? "1px solid #D97706"
                            : "1px solid #D1D5DB",
                          backgroundColor: isLiked ? "#FEF3C7" : "#FFFFFF",
                          color: isLiked ? "#92400E" : "#374151",
                          cursor: "pointer",
                          whiteSpace: "nowrap",
                          alignSelf: isMobile ? "flex-end" : "center",
                        }}
                      >
                        {isLiked ? "♥" : "♡"} 듣고 싶어요 {song.likes}
                      </button>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}

      {/* ===================== 1. 신입 지원 화면 ===================== */}
      {page === "apply" && (
        <div
          style={{
            maxWidth: "820px",
            margin: "0 auto",
            padding: isMobile ? "28px 20px 80px" : "52px 32px 100px",
          }}
        >
          <button
            type="button"
            onClick={goHome}
            style={{
              background: "transparent",
              border: "none",
              color: "#4B5563",
              fontSize: "13px",
              fontWeight: 600,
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
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: "#D97706",
              marginBottom: "8px",
            }}
          >
            NEW MEMBER RECRUITING
          </div>

          <h1
            style={{
              fontSize: isMobile ? "30px" : "42px",
              fontWeight: 800,
              lineHeight: 1.24,
              color: "#111827",
              margin: "0 0 12px",
              letterSpacing: "-0.02em",
            }}
          >
            새벽소리 신입 부원 지원
          </h1>

          <p
            style={{
              fontSize: isMobile ? "14px" : "15px",
              color: "#4B5563",
              margin: "0 0 26px",
              lineHeight: 1.6,
            }}
          >
            잘하는 것보다 음악을 좋아하는 마음을 기다립니다. 아래 항목을 작성해 제출해 주세요.
          </p>

          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "16px",
              padding: isMobile ? "24px 20px" : "38px",
              border: "1px solid #E5E7EB",
            }}
          >
            {applySubmitted ? (
              <div style={{ textAlign: "center", padding: "24px 12px" }}>
                <div
                  style={{
                    display: "inline-block",
                    padding: "5px 12px",
                    borderRadius: "6px",
                    backgroundColor: "#FEF3C7",
                    color: "#92400E",
                    fontSize: "12px",
                    fontWeight: 700,
                    marginBottom: "14px",
                  }}
                >
                  APPLICATION RECEIVED
                </div>
                <h2
                  style={{
                    fontSize: isMobile ? "22px" : "26px",
                    fontWeight: 800,
                    color: "#111827",
                    marginBottom: "10px",
                  }}
                >
                  {applyForm.name || "지원자"}님, 지원서가 접수되었습니다!
                </h2>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#4B5563",
                    marginBottom: "8px",
                    lineHeight: 1.6,
                  }}
                >
                  지원 분야:{" "}
                  <strong>{applyForm.positions.join(", ")}</strong>
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#4B5563",
                    marginBottom: "26px",
                    lineHeight: 1.6,
                  }}
                >
                  입력하신 연락처({applyForm.phone || "미입력"})로 면접 시간을 조율하는 안내 문자를 보내드리겠습니다.
                </p>
                <button
                  type="button"
                  onClick={goHome}
                  className="clean-btn"
                  style={{
                    padding: "12px 24px",
                    fontSize: "14px",
                    fontWeight: 700,
                    backgroundColor: "#111827",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  메인 화면으로 돌아가기
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit}>
                {/* 이름 / 학번 */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                    gap: "16px",
                    marginBottom: "16px",
                  }}
                >
                  <div>
                    <label style={labelStyle}>이름 *</label>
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
                    <label style={labelStyle}>학번 *</label>
                    <input
                      type="text"
                      required
                      placeholder="20270000"
                      value={applyForm.studentId}
                      onChange={(e) =>
                        setApplyForm({
                          ...applyForm,
                          studentId: e.target.value,
                        })
                      }
                      style={inputStyle}
                    />
                  </div>
                </div>

                {/* 학과 / 이메일 */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                    gap: "16px",
                    marginBottom: "16px",
                  }}
                >
                  <div>
                    <label style={labelStyle}>학과 *</label>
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
                  <div>
                    <label style={labelStyle}>이메일 *</label>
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

                {/* 연락처 + 면접 시간 조율 안내 문구 */}
                <div style={{ marginBottom: "20px" }}>
                  <label style={labelStyle}>핸드폰 번호 *</label>
                  <input
                    type="tel"
                    required
                    placeholder="010-0000-0000"
                    value={applyForm.phone}
                    onChange={(e) =>
                      setApplyForm({ ...applyForm, phone: e.target.value })
                    }
                    style={{
                      ...inputStyle,
                      maxWidth: isMobile ? "100%" : "360px",
                    }}
                  />
                  <p
                    style={{
                      margin: "6px 0 0",
                      fontSize: "12px",
                      color: "#6B7280",
                      lineHeight: 1.4,
                    }}
                  >
                    ※ 입력하신 번호로 면접 시간을 맞춰보는 안내 문자를 보내드릴 예정입니다.
                  </p>
                </div>

                {/* 지원 분야 선택 (기타 / 보컬 / 퍼커션 / 신디 / 베이스) */}
                <div style={{ marginBottom: "18px" }}>
                  <label style={labelStyle}>
                    지원 분야 선택 *{" "}
                    <span
                      style={{
                        fontWeight: 500,
                        fontSize: "12px",
                        color: "#6B7280",
                      }}
                    >
                      (중복 선택 가능)
                    </span>
                  </label>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "8px",
                    }}
                  >
                    {POSITIONS.map((pos) => {
                      const selected = applyForm.positions.includes(pos);
                      return (
                        <button
                          key={pos}
                          type="button"
                          onClick={() => togglePosition(pos)}
                          style={{
                            padding: "10px 18px",
                            fontSize: "14px",
                            fontWeight: 700,
                            borderRadius: "8px",
                            border: selected
                              ? "1.5px solid #111827"
                              : "1px solid #D1D5DB",
                            backgroundColor: selected ? "#111827" : "#FFFFFF",
                            color: selected ? "#FFFFFF" : "#374151",
                            cursor: "pointer",
                            transition: "all 0.15s ease",
                          }}
                        >
                          {selected ? `✓ ${pos}` : pos}
                        </button>
                      );
                    })}
                  </div>
                  {applyError && (
                    <p
                      style={{
                        margin: "6px 0 0",
                        fontSize: "12.5px",
                        fontWeight: 600,
                        color: "#DC2626",
                      }}
                    >
                      {applyError}
                    </p>
                  )}
                </div>

                {/* 지원 분야 경력 */}
                <div style={{ marginBottom: "16px" }}>
                  <label style={labelStyle}>지원 분야 경력</label>
                  <input
                    type="text"
                    placeholder="예: 없음(초보), 통기타 독학 6개월, 고등학교 밴드부 보컬 등 자유롭게 적어주세요"
                    value={applyForm.experience}
                    onChange={(e) =>
                      setApplyForm({ ...applyForm, experience: e.target.value })
                    }
                    style={inputStyle}
                  />
                </div>

                {/* 면접 가능한 시간 */}
                <div style={{ marginBottom: "16px" }}>
                  <label style={labelStyle}>면접 가능한 시간 *</label>
                  <input
                    type="text"
                    required
                    placeholder="예: 화/목 오후 5시 이후, 수요일 공강 시간대 가능"
                    value={applyForm.interviewTime}
                    onChange={(e) =>
                      setApplyForm({
                        ...applyForm,
                        interviewTime: e.target.value,
                      })
                    }
                    style={inputStyle}
                  />
                </div>

                {/* 지원 동기 */}
                <div style={{ marginBottom: "22px" }}>
                  <label style={labelStyle}>지원 동기 *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="새벽소리와 함께하고 싶은 이유를 편하게 들려주세요."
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

                {/* 초보자 환영 안내 */}
                <div
                  style={{
                    padding: "14px 16px",
                    borderRadius: "10px",
                    backgroundColor: "#FEF3C7",
                    border: "1px solid #FDE68A",
                    color: "#92400E",
                    fontSize: "13.5px",
                    fontWeight: 600,
                    lineHeight: 1.5,
                    marginBottom: "22px",
                  }}
                >
                  악기를 한 번도 다뤄보지 않은 <strong>초보자도 대환영</strong>합니다! 기초부터 선배·동기들과 함께 차근차근 배워갈 수 있으니 부담 없이 지원해 주세요.
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button
                    type="submit"
                    className="clean-btn"
                    style={{
                      width: isMobile ? "100%" : "auto",
                      padding: "13px 26px",
                      fontSize: "14.5px",
                      fontWeight: 700,
                      backgroundColor: "#111827",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "8px",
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
            maxWidth: "440px",
            margin: "0 auto",
            padding: isMobile ? "32px 20px 90px" : "60px 24px 110px",
          }}
        >
          <button
            type="button"
            onClick={goHome}
            style={{
              background: "transparent",
              border: "none",
              color: "#4B5563",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
              padding: 0,
              marginBottom: "20px",
            }}
          >
            ← 홈으로 돌아가기
          </button>

          <div
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "16px",
              padding: isMobile ? "26px 20px" : "34px 32px",
              border: "1px solid #E5E7EB",
            }}
          >
            {/* 로그인 / 회원가입 탭 전환 */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "4px",
                backgroundColor: "#F3F4F6",
                padding: "4px",
                borderRadius: "10px",
                marginBottom: "22px",
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setAuthMode("login");
                  setLoginMessage("");
                }}
                style={{
                  padding: "8px 12px",
                  fontSize: "13px",
                  fontWeight: 700,
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  backgroundColor:
                    authMode === "login" ? "#111827" : "transparent",
                  color: authMode === "login" ? "#FFFFFF" : "#4B5563",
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
                  padding: "8px 12px",
                  fontSize: "13px",
                  fontWeight: 700,
                  borderRadius: "8px",
                  border: "none",
                  cursor: "pointer",
                  backgroundColor:
                    authMode === "signup" ? "#111827" : "transparent",
                  color: authMode === "signup" ? "#FFFFFF" : "#4B5563",
                }}
              >
                부원 회원가입
              </button>
            </div>

            {authMode === "login" ? (
              <>
                <h1
                  style={{
                    fontSize: isMobile ? "22px" : "24px",
                    fontWeight: 800,
                    color: "#111827",
                    margin: "0 0 8px",
                  }}
                >
                  새벽소리 회원 로그인
                </h1>
                <p
                  style={{
                    fontSize: "13.5px",
                    color: "#4B5563",
                    margin: "0 0 22px",
                    lineHeight: 1.5,
                  }}
                >
                  공식일정, 공지사항, 2026 동아리원 명단은 로그인 후 열람할 수 있습니다.
                </p>

                <form onSubmit={handleLoginSubmit}>
                  <div style={{ marginBottom: "14px" }}>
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

                  <div style={{ marginBottom: "18px" }}>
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
                        padding: "11px 13px",
                        borderRadius: "8px",
                        backgroundColor: "#FEF2F2",
                        color: "#DC2626",
                        fontSize: "13px",
                        fontWeight: 600,
                        marginBottom: "16px",
                        lineHeight: 1.5,
                      }}
                    >
                      {loginMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="clean-btn"
                    style={{
                      width: "100%",
                      padding: "13px",
                      fontSize: "14.5px",
                      fontWeight: 700,
                      backgroundColor: "#111827",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                  >
                    로그인하고 회원 공간 입장 →
                  </button>
                </form>

                <div
                  style={{
                    marginTop: "16px",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    backgroundColor: "#F3F4F6",
                    fontSize: "12px",
                    color: "#4B5563",
                    lineHeight: 1.5,
                  }}
                >
                  체험용 계정: 아이디 <strong>daybreak</strong> / 비밀번호{" "}
                  <strong>1234</strong>
                </div>
              </>
            ) : (
              <>
                <h1
                  style={{
                    fontSize: isMobile ? "22px" : "24px",
                    fontWeight: 800,
                    color: "#111827",
                    margin: "0 0 8px",
                  }}
                >
                  새벽소리 부원 회원가입
                </h1>
                <p
                  style={{
                    fontSize: "13.5px",
                    color: "#4B5563",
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
                        {[
                          "32기",
                          "33기",
                          "34기",
                          "35기",
                          "36기",
                          "37기",
                          "38기",
                        ].map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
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

                  <div style={{ marginBottom: "18px" }}>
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
                        padding: "11px 13px",
                        borderRadius: "8px",
                        backgroundColor: "#FEF2F2",
                        color: "#DC2626",
                        fontSize: "13px",
                        fontWeight: 600,
                        marginBottom: "16px",
                      }}
                    >
                      {loginMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="clean-btn"
                    style={{
                      width: "100%",
                      padding: "13px",
                      fontSize: "14.5px",
                      fontWeight: 700,
                      backgroundColor: "#111827",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "8px",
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
                marginTop: "20px",
                paddingTop: "14px",
                borderTop: "1px solid #E5E7EB",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "13px",
                color: "#6B7280",
              }}
            >
              <span>새벽소리 신입 모집 지원은?</span>
              <button
                type="button"
                onClick={openApply}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#111827",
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
            maxWidth: "1020px",
            margin: "0 auto",
            padding: isMobile ? "28px 18px 80px" : "48px 32px 100px",
          }}
        >
          {/* 상단 회원 환영 배너 */}
          <div
            style={{
              backgroundColor: "#111827",
              color: "#FFFFFF",
              borderRadius: "16px",
              padding: isMobile ? "24px 20px" : "32px 36px",
              marginBottom: "20px",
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
                  display: "inline-block",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  backgroundColor: "rgba(255, 255, 255, 0.12)",
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: "#FDE68A",
                  marginBottom: "10px",
                }}
              >
                DAYBREAK SOUND MEMBER LOUNGE
              </div>
              <h1
                style={{
                  fontSize: isMobile ? "22px" : "28px",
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
                  color: "#D1D5DB",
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
                  padding: "9px 15px",
                  fontSize: "12.5px",
                  fontWeight: 600,
                  backgroundColor: "rgba(255, 255, 255, 0.12)",
                  color: "#FFFFFF",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                메인 홈으로
              </button>
              <button
                type="button"
                onClick={handleLogout}
                style={{
                  padding: "9px 15px",
                  fontSize: "12.5px",
                  fontWeight: 700,
                  backgroundColor: "#FFFFFF",
                  color: "#111827",
                  border: "none",
                  borderRadius: "8px",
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
              gap: "6px",
              backgroundColor: "#F3F4F6",
              padding: "6px",
              borderRadius: "12px",
              border: "1px solid #E5E7EB",
              marginBottom: "22px",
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
                    padding: isMobile ? "10px 8px" : "12px 16px",
                    fontSize: isMobile ? "12.5px" : "14px",
                    fontWeight: 700,
                    borderRadius: "9px",
                    border: "none",
                    cursor: "pointer",
                    backgroundColor: active ? "#111827" : "transparent",
                    color: active ? "#FFFFFF" : "#4B5563",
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
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "14px",
                  padding: isMobile ? "18px 16px" : "22px 24px",
                  border: "1px solid #E5E7EB",
                  marginBottom: "20px",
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
                        fontSize: isMobile ? "19px" : "21px",
                        fontWeight: 800,
                        color: "#111827",
                        margin: 0,
                      }}
                    >
                      새벽소리 회원 명단 (2026)
                    </h2>
                    <p
                      style={{
                        fontSize: "12.5px",
                        color: "#6B7280",
                        margin: "4px 0 0",
                      }}
                    >
                      총 {roster.length}명 · 기수별 필터 및 프로필 수정 가능
                    </p>
                  </div>

                  <input
                    type="text"
                    placeholder="이름, 포지션, 역할, 상태 검색..."
                    value={rosterSearch}
                    onChange={(e) => setRosterSearch(e.target.value)}
                    style={{
                      ...inputStyle,
                      width: isMobile ? "100%" : "250px",
                      padding: "9px 13px",
                      fontSize: "13px",
                    }}
                  />
                </div>

                {/* 기수 필터 칩 */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "6px",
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
                          padding: "6px 12px",
                          fontSize: "12.5px",
                          fontWeight: 700,
                          borderRadius: "7px",
                          border: isSelected
                            ? "1px solid #111827"
                            : "1px solid #E5E7EB",
                          backgroundColor: isSelected ? "#111827" : "#F9FAFB",
                          color: isSelected ? "#FFFFFF" : "#374151",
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
                  gap: "20px",
                }}
              >
                {groupedRoster.map((group) => (
                  <div
                    key={group.generation}
                    style={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "14px",
                      padding: isMobile ? "18px 16px" : "24px 26px",
                      border: "1px solid #E5E7EB",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginBottom: "16px",
                        paddingBottom: "12px",
                        borderBottom: "1px solid #F3F4F6",
                      }}
                    >
                      <span
                        style={{
                          padding: "4px 11px",
                          borderRadius: "6px",
                          backgroundColor: "#111827",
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
                          fontWeight: 600,
                          color: "#6B7280",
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
                            className="clean-card"
                            style={{
                              backgroundColor: "#FAF9F6",
                              borderRadius: "12px",
                              padding: "15px",
                              border: "1px solid #E5E7EB",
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
                              {member.photoUrl ? (
                                <img
                                  src={member.photoUrl}
                                  alt={member.name}
                                  style={{
                                    width: "44px",
                                    height: "44px",
                                    borderRadius: "999px",
                                    objectFit: "cover",
                                    border: "1px solid #D1D5DB",
                                    flexShrink: 0,
                                  }}
                                />
                              ) : (
                                <div
                                  style={{
                                    width: "44px",
                                    height: "44px",
                                    borderRadius: "999px",
                                    backgroundColor: "#1F2937",
                                    color: "#FFFFFF",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "15px",
                                    fontWeight: 800,
                                    flexShrink: 0,
                                  }}
                                >
                                  {member.name.slice(0, 1)}
                                </div>
                              )}

                              <div style={{ flex: 1, minWidth: 0 }}>
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "baseline",
                                    flexWrap: "wrap",
                                    gap: "6px",
                                  }}
                                >
                                  <span
                                    style={{
                                      fontSize: "16px",
                                      fontWeight: 800,
                                      color: "#111827",
                                    }}
                                  >
                                    {member.name}
                                  </span>

                                  {member.position && (
                                    <span
                                      style={{
                                        fontSize: "11px",
                                        fontWeight: 700,
                                        color: "#374151",
                                        backgroundColor: "#E5E7EB",
                                        padding: "2px 7px",
                                        borderRadius: "5px",
                                      }}
                                    >
                                      {member.position}
                                    </span>
                                  )}
                                </div>

                                <div
                                  style={{
                                    fontSize: "12px",
                                    color: "#6B7280",
                                    marginTop: "4px",
                                  }}
                                >
                                  {member.generation} · {member.role} ·{" "}
                                  {member.age}
                                </div>
                              </div>
                            </div>

                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                paddingTop: "8px",
                                borderTop: "1px solid #E5E7EB",
                              }}
                            >
                              <span
                                style={{
                                  fontSize: "11px",
                                  fontWeight: 700,
                                  padding: "3px 8px",
                                  borderRadius: "5px",
                                  backgroundColor: isMilitary
                                    ? "#ECFDF5"
                                    : isLeaveOrSenior
                                    ? "#FEF3C7"
                                    : "#F3F4F6",
                                  color: isMilitary
                                    ? "#047857"
                                    : isLeaveOrSenior
                                    ? "#92400E"
                                    : "#1F2937",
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
                                  fontWeight: 600,
                                  color: "#6B7280",
                                  cursor: "pointer",
                                  padding: 0,
                                }}
                              >
                                {isEditing ? "취소" : "프로필 수정"}
                              </button>
                            </div>

                            {isEditing && (
                              <div
                                style={{
                                  marginTop: "4px",
                                  paddingTop: "10px",
                                  borderTop: "1px solid #E5E7EB",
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
                                    backgroundColor: "#111827",
                                    color: "#FFFFFF",
                                    border: "none",
                                    borderRadius: "7px",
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
                gap: "18px",
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "14px",
                  padding: isMobile ? "20px 18px" : "28px 30px",
                  border: "1px solid #E5E7EB",
                }}
              >
                <h2
                  style={{
                    fontSize: isMobile ? "19px" : "22px",
                    fontWeight: 800,
                    color: "#111827",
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
                      className="clean-card"
                      style={{
                        backgroundColor: "#FAF9F6",
                        borderRadius: "12px",
                        padding: "16px 20px",
                        border: "1px solid #E5E7EB",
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
                              padding: "3px 9px",
                              borderRadius: "5px",
                              backgroundColor: "#111827",
                              color: "#FFFFFF",
                              fontSize: "11.5px",
                              fontWeight: 700,
                            }}
                          >
                            {sched.date}
                          </span>
                          <span
                            style={{
                              padding: "3px 8px",
                              borderRadius: "5px",
                              backgroundColor: "#FEF3C7",
                              color: "#92400E",
                              fontSize: "11px",
                              fontWeight: 700,
                            }}
                          >
                            {sched.category}
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: "16.5px",
                            fontWeight: 800,
                            color: "#111827",
                            marginBottom: "4px",
                          }}
                        >
                          {sched.title}
                        </div>
                        <div
                          style={{
                            fontSize: "13px",
                            color: "#4B5563",
                          }}
                        >
                          {sched.detail}
                        </div>
                      </div>

                      <div
                        style={{
                          fontSize: "12.5px",
                          fontWeight: 600,
                          color: "#374151",
                          backgroundColor: "#FFFFFF",
                          padding: "7px 12px",
                          borderRadius: "8px",
                          border: "1px solid #E5E7EB",
                          whiteSpace: "nowrap",
                        }}
                      >
                        장소 · {sched.place}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <form
                onSubmit={handleAddSchedule}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "14px",
                  padding: isMobile ? "20px 18px" : "26px 30px",
                  border: "1px solid #E5E7EB",
                }}
              >
                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: 800,
                    color: "#111827",
                    margin: "0 0 14px",
                  }}
                >
                  + 새 공식일정 추가하기
                </h3>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: isMobile ? "1fr" : "1fr 1.5fr 1fr",
                    gap: "10px",
                    marginBottom: "10px",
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
                    gap: "10px",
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
                    className="clean-btn"
                    style={{
                      padding: "12px 20px",
                      fontSize: "13.5px",
                      fontWeight: 700,
                      backgroundColor: "#111827",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "8px",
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
                gap: "18px",
              }}
            >
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "14px",
                  padding: isMobile ? "20px 18px" : "28px 30px",
                  border: "1px solid #E5E7EB",
                }}
              >
                <h2
                  style={{
                    fontSize: isMobile ? "19px" : "22px",
                    fontWeight: 800,
                    color: "#111827",
                    margin: "0 0 18px",
                  }}
                >
                  부원 전용 공지사항
                </h2>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  {notices.map((notice) => (
                    <div
                      key={notice.id}
                      className="clean-card"
                      style={{
                        backgroundColor: "#FAF9F6",
                        borderRadius: "12px",
                        padding: "18px 20px",
                        border: notice.pinned
                          ? "1.5px solid #D97706"
                          : "1px solid #E5E7EB",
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
                                padding: "2px 8px",
                                borderRadius: "5px",
                                backgroundColor: "#D97706",
                                color: "#FFFFFF",
                                fontSize: "11px",
                                fontWeight: 700,
                              }}
                            >
                              중요 공지
                            </span>
                          )}
                          <h3
                            style={{
                              fontSize: "16px",
                              fontWeight: 800,
                              color: "#111827",
                              margin: 0,
                            }}
                          >
                            {notice.title}
                          </h3>
                        </div>

                        <span
                          style={{
                            fontSize: "12px",
                            color: "#6B7280",
                          }}
                        >
                          {notice.author} · {notice.date}
                        </span>
                      </div>

                      <p
                        style={{
                          margin: 0,
                          fontSize: "14px",
                          color: "#374151",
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

              <form
                onSubmit={handleAddNotice}
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "14px",
                  padding: isMobile ? "20px 18px" : "26px 30px",
                  border: "1px solid #E5E7EB",
                }}
              >
                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: 800,
                    color: "#111827",
                    margin: "0 0 14px",
                  }}
                >
                  + 새 공지사항 작성하기
                </h3>
                <div style={{ marginBottom: "10px" }}>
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
                <div style={{ marginBottom: "12px" }}>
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
                    className="clean-btn"
                    style={{
                      padding: "11px 22px",
                      fontSize: "13.5px",
                      fontWeight: 700,
                      backgroundColor: "#111827",
                      color: "#FFFFFF",
                      border: "none",
                      borderRadius: "8px",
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
                zIndex: 35,
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                padding: "14px 14px",
                backgroundColor: "#FFFFFF",
                borderRadius: "12px",
                border: "1px solid #E5E7EB",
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
                      gap: "8px",
                      background: "transparent",
                      border: "none",
                      cursor: "pointer",
                      padding: "3px 2px",
                      fontSize: isActive ? "13.5px" : "12.5px",
                      fontWeight: isActive ? 800 : 500,
                      color: isActive ? "#111827" : "#9CA3AF",
                    }}
                  >
                    <span>{item.label}</span>
                    <span
                      style={{
                        width: "6px",
                        height: "6px",
                        borderRadius: "999px",
                        backgroundColor: isActive ? "#D97706" : "#D1D5DB",
                      }}
                    />
                  </button>
                );
              })}
            </aside>
          )}

          {/* 첫 화면 히어로 섹션 (움직이는 기타/마이크 애니메이션 제거, 담백한 레이아웃) */}
          <div
            id="top"
            style={{
              maxWidth: "1020px",
              margin: "0 auto",
              padding: isMobile ? "36px 20px 32px" : "68px 88px 48px 48px",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "5px 11px",
                fontSize: "11.5px",
                fontWeight: 700,
                letterSpacing: "0.05em",
                backgroundColor: "#FEF3C7",
                color: "#92400E",
                borderRadius: "6px",
              }}
            >
              CHOSUN UNIV. IT CONVERGENCE BAND · SINCE 1988
            </span>

            <h1
              style={{
                fontSize: isMobile ? "32px" : "48px",
                lineHeight: 1.24,
                fontWeight: 800,
                margin: "16px 0 14px",
                letterSpacing: "-0.025em",
                color: "#111827",
                wordBreak: "keep-all",
              }}
            >
              새벽소리에 오신 걸 환영합니다.
            </h1>

            <p
              style={{
                fontSize: isMobile ? "15.5px" : "18px",
                fontWeight: 500,
                color: "#4B5563",
                marginBottom: "28px",
                lineHeight: 1.6,
                wordBreak: "keep-all",
              }}
            >
              좋아하는 마음이 무대와 음악이 되는 곳, IT융합대학 밴드 동아리 새벽소리입니다.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: isMobile ? "32px" : "44px",
              }}
            >
              <button
                type="button"
                onClick={openApply}
                className="clean-btn"
                style={{
                  flex: isMobile ? "1 1 auto" : "none",
                  padding: isMobile ? "12px 18px" : "13px 22px",
                  fontSize: "14.5px",
                  fontWeight: 700,
                  backgroundColor: "#111827",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                신입 부원 지원하기 →
              </button>
              <button
                type="button"
                onClick={openSongs}
                className="clean-btn"
                style={{
                  flex: isMobile ? "1 1 auto" : "none",
                  padding: isMobile ? "12px 18px" : "13px 22px",
                  fontSize: "14.5px",
                  fontWeight: 700,
                  backgroundColor: "#FFFFFF",
                  color: "#111827",
                  border: "1px solid #D1D5DB",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                정기공연 노래 추천하기
              </button>
            </div>

            <div
              style={{
                width: "100%",
                borderRadius: "14px",
                overflow: "hidden",
                border: "1px solid #E5E7EB",
              }}
            >
              <img
                src={clubPhoto}
                alt="새벽소리 대표 사진"
                style={{
                  width: "100%",
                  height: isMobile ? "230px" : "420px",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </div>

          {/* 본문 스크롤 섹션들 */}
          <main
            style={{
              maxWidth: "1020px",
              margin: "0 auto",
              padding: isMobile ? "12px 20px 64px" : "20px 88px 80px 48px",
              display: "flex",
              flexDirection: "column",
              gap: isMobile ? "32px" : "56px",
            }}
          >
            {/* 1. 소개 섹션 */}
            <RevealSection id="intro">
              <div
                style={{
                  backgroundColor: "#111827",
                  color: "#FFFFFF",
                  borderRadius: "16px",
                  padding: isMobile ? "30px 22px" : "48px 44px",
                }}
              >
                <p
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: "#FDE68A",
                    marginBottom: "10px",
                  }}
                >
                  ABOUT US
                </p>
                <h2
                  style={{
                    fontSize: isMobile ? "24px" : "34px",
                    fontWeight: 800,
                    lineHeight: 1.35,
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
                    fontSize: isMobile ? "14px" : "15.5px",
                    color: "#D1D5DB",
                    marginBottom: "22px",
                    lineHeight: 1.6,
                  }}
                >
                  IT융합대학의 음악을 사랑하는 사람들이 모인 동아리입니다.
                </p>

                <div style={{ marginBottom: isMobile ? "24px" : "32px" }}>
                  <button
                    type="button"
                    onClick={openAbout}
                    className="clean-btn"
                    style={{
                      padding: "10px 18px",
                      fontSize: "13.5px",
                      fontWeight: 700,
                      color: "#111827",
                      backgroundColor: "#FFFFFF",
                      border: "none",
                      borderRadius: "8px",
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
                    gap: isMobile ? "16px" : "24px",
                    borderTop: "1px solid rgba(255, 255, 255, 0.15)",
                    paddingTop: "22px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: isMobile ? "24px" : "30px",
                        fontWeight: 800,
                      }}
                    >
                      1988~
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: "#9CA3AF",
                        marginTop: "4px",
                      }}
                    >
                      38년 전통 단과대 밴드
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: isMobile ? "24px" : "30px",
                        fontWeight: 800,
                      }}
                    >
                      43명
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: "#9CA3AF",
                        marginTop: "4px",
                      }}
                    >
                      함께하는 동아리원
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: isMobile ? "24px" : "30px",
                        fontWeight: 800,
                      }}
                    >
                      매주 목요일
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        color: "#9CA3AF",
                        marginTop: "4px",
                      }}
                    >
                      정기모임 & 합주
                    </div>
                  </div>
                </div>
              </div>
            </RevealSection>

            {/* 2. 소식 섹션 */}
            <RevealSection id="news">
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "16px",
                  padding: isMobile ? "26px 20px" : "42px 44px",
                  border: "1px solid #E5E7EB",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: isMobile ? "column" : "row",
                    justifyContent: "space-between",
                    alignItems: isMobile ? "flex-start" : "flex-end",
                    gap: "6px",
                    marginBottom: "22px",
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        color: "#D97706",
                      }}
                    >
                      NOTICE
                    </span>
                    <h2
                      style={{
                        fontSize: isMobile ? "22px" : "28px",
                        fontWeight: 800,
                        marginTop: "4px",
                        color: "#111827",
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
                      fontSize: "12.5px",
                      fontWeight: 600,
                      color: "#4B5563",
                      cursor: "pointer",
                      padding: 0,
                    }}
                  >
                    전체 공지사항은 회원 공간에서 확인 →
                  </button>
                </div>

                {[
                  {
                    num: "01",
                    title: "2027 신입 회원 모집",
                    desc: "새벽소리와 함께할 신입 회원을 기다립니다.",
                    date: "3월 10일",
                  },
                  {
                    num: "02",
                    title: "18번째 정기공연 찬란",
                    desc: "새벽소리 18번째 정기공연 찬란을 보헤미안 극장에서 잘 마쳤습니다.",
                    date: "11월 7일 (토)",
                  },
                  {
                    num: "03",
                    title: "새벽소리 겨울 야유회",
                    desc: "새벽소리에서 가는 2026 마지막 야유회 즐길 준비 되셨나요~??",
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
                      padding: "18px 0",
                      borderTop: "1px solid #F3F4F6",
                      borderBottom: idx === 2 ? "1px solid #F3F4F6" : "none",
                      gap: isMobile ? "8px" : "20px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: isMobile ? "12px" : "18px",
                        alignItems: "flex-start",
                        flex: 1,
                      }}
                    >
                      <span
                        style={{
                          fontSize: "13.5px",
                          fontWeight: 800,
                          color: "#D97706",
                          paddingTop: "2px",
                          flexShrink: 0,
                        }}
                      >
                        {item.num}
                      </span>
                      <div>
                        <div
                          style={{
                            fontSize: isMobile ? "16px" : "17.5px",
                            fontWeight: 700,
                            color: "#111827",
                            marginBottom: "4px",
                          }}
                        >
                          {item.title}
                        </div>
                        <div
                          style={{
                            fontSize: isMobile ? "13px" : "14px",
                            color: "#4B5563",
                            lineHeight: 1.5,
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
                        color: "#6B7280",
                        whiteSpace: "nowrap",
                        paddingLeft: isMobile ? "26px" : "0",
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
                  backgroundColor: "#F3F4F6",
                  borderRadius: "16px",
                  padding: isMobile ? "26px 20px" : "42px 44px",
                  border: "1px solid #E5E7EB",
                }}
              >
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: "#D97706",
                  }}
                >
                  SCHEDULE
                </span>
                <h2
                  style={{
                    fontSize: isMobile ? "22px" : "28px",
                    fontWeight: 800,
                    margin: "4px 0 20px",
                    color: "#111827",
                  }}
                >
                  주요 일정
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
                      place: "순천",
                    },
                  ].map((sched) => (
                    <div
                      key={sched.title}
                      className="clean-card"
                      style={{
                        backgroundColor: "#FFFFFF",
                        borderRadius: "12px",
                        padding: "20px",
                        border: "1px solid #E5E7EB",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "#92400E",
                          backgroundColor: "#FEF3C7",
                          padding: "3px 9px",
                          borderRadius: "6px",
                          marginBottom: "10px",
                        }}
                      >
                        {sched.date}
                      </span>
                      <div
                        style={{
                          fontSize: "16px",
                          fontWeight: 700,
                          color: "#111827",
                          marginBottom: "6px",
                        }}
                      >
                        {sched.title}
                      </div>
                      <p
                        style={{
                          fontSize: "13px",
                          color: "#6B7280",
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

            {/* 4. 사진 섹션 + 추천곡 배너 연결 */}
            <RevealSection id="gallery">
              <div
                style={{
                  backgroundColor: "#FFFFFF",
                  borderRadius: "16px",
                  padding: isMobile ? "26px 20px" : "42px 44px",
                  border: "1px solid #E5E7EB",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexDirection: isMobile ? "column" : "row",
                    justifyContent: "space-between",
                    alignItems: isMobile ? "flex-start" : "flex-end",
                    gap: "10px",
                    marginBottom: "20px",
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        color: "#D97706",
                      }}
                    >
                      OUR MOMENTS
                    </span>
                    <h2
                      style={{
                        fontSize: isMobile ? "22px" : "28px",
                        fontWeight: 800,
                        marginTop: "4px",
                        color: "#111827",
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
                        color: "#374151",
                        textDecoration: "none",
                      }}
                    >
                      <InstagramIcon size={14} />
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
                        color: "#374151",
                        textDecoration: "none",
                      }}
                    >
                      <YoutubeIcon size={14} />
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
                  <div style={{ borderRadius: "12px", overflow: "hidden" }}>
                    <img
                      src={clubPhoto}
                      alt="함께한 순간 1"
                      style={{
                        width: "100%",
                        height: isMobile ? "220px" : "330px",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>
                  <div
                    style={{
                      borderRadius: "12px",
                      backgroundColor: "#111827",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: "20px",
                      padding: "24px",
                      color: "#FFFFFF",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: "11.5px",
                          fontWeight: 700,
                          color: "#FDE68A",
                          marginBottom: "8px",
                        }}
                      >
                        NEXT CONCERT SETLIST
                      </div>
                      <div
                        style={{
                          fontSize: "18px",
                          fontWeight: 800,
                          lineHeight: 1.45,
                          marginBottom: "10px",
                          wordBreak: "keep-all",
                        }}
                      >
                        다음 정기공연에서
                        <br />
                        듣고 싶은 노래가 있나요?
                      </div>
                      <p
                        style={{
                          fontSize: "13px",
                          color: "#D1D5DB",
                          lineHeight: 1.5,
                          margin: 0,
                          wordBreak: "keep-all",
                        }}
                      >
                        학우 여러분의 신청곡을 받아 정기공연 셋리스트에 반영합니다.
                      </p>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                      }}
                    >
                      <button
                        type="button"
                        onClick={openSongs}
                        className="clean-btn"
                        style={{
                          padding: "11px 16px",
                          fontSize: "13.5px",
                          fontWeight: 700,
                          backgroundColor: "#FFFFFF",
                          color: "#111827",
                          border: "none",
                          borderRadius: "8px",
                          cursor: "pointer",
                          textAlign: "center",
                        }}
                      >
                        정기공연 노래 추천하기 →
                      </button>
                      <a
                        href={YOUTUBE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          fontSize: "12.5px",
                          fontWeight: 600,
                          color: "#9CA3AF",
                          textDecoration: "none",
                          textAlign: "center",
                          paddingTop: "4px",
                        }}
                      >
                        지난 정기공연 영상 보러가기 ↗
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
              maxWidth: "1020px",
              margin: "0 auto",
              padding: isMobile ? "24px 20px 44px" : "28px 88px 52px 48px",
              borderTop: "1px solid #E5E7EB",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              fontSize: "12px",
              color: "#6B7280",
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
                    color: "#111827",
                    fontSize: "13px",
                  }}
                >
                  새벽소리.
                </strong>{" "}
                — 조선대학교 IT융합대학 4층 4208호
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
                    gap: "5px",
                    color: "#374151",
                    fontWeight: 600,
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
                    gap: "5px",
                    color: "#374151",
                    fontWeight: 600,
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
                color: "#4B5563",
                lineHeight: 1.6,
              }}
            >
              <span>문의 · 회장 정찬혁 010-3328-7002</span>
              <span>부회장 오창효 010-7200-5074</span>
              <span>총무 김나연 010-7610-5351</span>
            </div>

            <div style={{ fontSize: "11px", color: "#9CA3AF" }}>
              궁금한 점이나 가입 문의는 언제든 편하게 연락 주세요!
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
