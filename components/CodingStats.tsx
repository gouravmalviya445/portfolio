"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { Easing, motion, useInView } from "framer-motion";
import { BsGithub } from "react-icons/bs";
import { SiLeetcode } from "react-icons/si";
import { ExternalLink, GitCommit, FolderGit2, Trophy, Target, Zap } from "lucide-react";
import { easeOutExpo } from "@/lib/motion";

interface GitHubData {
  totalContributions: number;
  publicRepos: number;
  contributionsByYear: Record<string, number>;
}

interface LeetCodeData {
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalSubmissions: number;
  acceptanceRate: number;
}

function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
  duration = 1600,
  delay = 0,
  shouldAnimate = false,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  delay?: number;
  shouldAnimate?: boolean;
}) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!shouldAnimate) return;
    const t = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(t);
  }, [delay, shouldAnimate]);

  useEffect(() => {
    if (!started) return;
    const st = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - st) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [started, target, duration]);

  return (
    <span>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

function ProgressRing({
  percentage,
  size = 68,
  strokeWidth = 4,
  color,
  delay = 0,
  shouldAnimate = false,
}: {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color: string;
  delay?: number;
  shouldAnimate?: boolean;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;
    const t = setTimeout(() => setProgress(percentage), delay);
    return () => clearTimeout(t);
  }, [shouldAnimate, percentage, delay]);

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        className="text-borderClr"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference - (progress / 100) * circumference}
        style={{ transition: "stroke-dashoffset 1.4s cubic-bezier(0.16, 1, 0.3, 1)" }}
      />
    </svg>
  );
}

function DifficultyBar({
  label,
  solved,
  total,
  color,
  delay = 0,
  shouldAnimate = false,
}: {
  label: string;
  solved: number;
  total: number;
  color: string;
  delay?: number;
  shouldAnimate?: boolean;
}) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;
    const t = setTimeout(() => {
      setWidth(total > 0 ? (solved / total) * 100 : 0);
    }, delay);
    return () => clearTimeout(t);
  }, [shouldAnimate, solved, total, delay]);

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center text-xs">
        <span className="text-secondary">{label}</span>
        <span className="font-mono font-semibold text-primary">
          <AnimatedCounter
            target={solved}
            shouldAnimate={shouldAnimate}
            delay={delay}
            duration={1200}
          />
        </span>
      </div>
      <div className="h-1.5 bg-borderClr/60 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${width}%`,
            backgroundColor: color,
            transition: "width 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        />
      </div>
    </div>
  );
}

function MiniHeatmap({
  contributions,
}: {
  contributions: { date: string; count: number; level: number }[];
}) {
  const recentContributions = contributions
    .filter((c) => {
      const d = new Date(c.date);
      const now = new Date();
      const diff = (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);
      return diff >= 0 && diff <= 140;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const levelColors = [
    "bg-borderClr/50",
    "bg-accent/25",
    "bg-accent/45",
    "bg-accent/70",
    "bg-accent",
  ];

  return (
    <div className="flex gap-[3px] flex-wrap">
      {recentContributions.map((day) => (
        <div
          key={day.date}
          className={`w-[12px] h-[12px] rounded-[2px] ${levelColors[day.level] ?? levelColors[0]}`}
          title={`${day.date}: ${day.count} contributions`}
        />
      ))}
    </div>
  );
}

const CodingStats: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.15 });

  const [githubData, setGithubData] = useState<GitHubData | null>(null);
  const [leetcodeData, setLeetcodeData] = useState<LeetCodeData | null>(null);
  const [contributions, setContributions] = useState<
    { date: string; count: number; level: number }[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    try {
      setIsLoading(true);
      const [ghContribRes, ghProfileRes, lcRes] = await Promise.allSettled([
        fetch("https://github-contributions-api.jogruber.de/v4/gouravmalviya445"),
        fetch("https://api.github.com/users/gouravmalviya445"),
        fetch("https://alfa-leetcode-api.onrender.com/gouravmalviya445/solved"),
      ]);

      if (ghContribRes.status === "fulfilled" && ghContribRes.value.ok) {
        const ghContrib = await ghContribRes.value.json();
        const totals = ghContrib.total as Record<string, number>;
        const totalContributions = Object.values(totals).reduce(
          (sum: number, val: number) => sum + val,
          0
        );

        let publicRepos = 39;
        if (ghProfileRes.status === "fulfilled" && ghProfileRes.value.ok) {
          const profile = await ghProfileRes.value.json();
          publicRepos = profile.public_repos;
        }

        setGithubData({
          totalContributions,
          publicRepos,
          contributionsByYear: totals,
        });
        setContributions(ghContrib.contributions || []);
      }

      if (lcRes.status === "fulfilled" && lcRes.value.ok) {
        const lc = await lcRes.value.json();
        const totalSubmissions =
          lc.acSubmissionNum?.find(
            (s: { difficulty: string; submissions: number }) =>
              s.difficulty === "All"
          )?.submissions || 0;
        const totalAttempts =
          lc.totalSubmissionNum?.find(
            (s: { difficulty: string; submissions: number }) =>
              s.difficulty === "All"
          )?.submissions || 0;

        setLeetcodeData({
          totalSolved: lc.solvedProblem,
          easySolved: lc.easySolved,
          mediumSolved: lc.mediumSolved,
          hardSolved: lc.hardSolved,
          totalSubmissions,
          acceptanceRate:
            totalAttempts > 0
              ? Math.round((totalSubmissions / totalAttempts) * 100)
              : 0,
        });
      }
    } catch {
      // Fallback values render when offline or rate-limited
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const gh = githubData || {
    totalContributions: 594,
    publicRepos: 39,
    contributionsByYear: {},
  };
  const lc = leetcodeData || {
    totalSolved: 198,
    easySolved: 94,
    mediumSolved: 96,
    hardSolved: 8,
    totalSubmissions: 422,
    acceptanceRate: 62,
  };

  return (
    <section
      id="stats"
      className="py-24 md:py-32 bg-bg border-t border-borderClr"
      ref={sectionRef}
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: easeOutExpo as unknown as Easing[] }}
        >
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary tracking-tight leading-[1.08]">
            Coding activity
          </h2>
          <p className="text-secondary max-w-xl mt-4 text-base leading-relaxed">
            Live snapshots from GitHub and LeetCode tracking commits,
            repositories, and problem-solving consistency.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 0.75,
            delay: 0.12,
            ease: easeOutExpo as unknown as Easing[],
          }}
        >
          <div className="bg-whiteSec border border-borderClr rounded-xs p-7 md:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-7">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xs border border-borderClr bg-bg flex items-center justify-center text-primary">
                    <BsGithub size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-heading font-bold text-primary">
                      GitHub
                    </h3>
                    <span className="text-xs text-muted font-mono">
                      @gouravmalviya445
                    </span>
                  </div>
                </div>
                <a
                  href="https://github.com/gouravmalviya445"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:text-accent transition-colors"
                >
                  Profile
                  <ExternalLink size={12} />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-7">
                <div className="border-t border-borderClr pt-4">
                  <div className="flex items-center gap-1.5 text-xs text-secondary mb-1.5">
                    <GitCommit size={13} className="text-accent" />
                    Contributions
                  </div>
                  <div className="text-3xl md:text-4xl font-heading font-bold text-primary">
                    <AnimatedCounter
                      target={gh.totalContributions}
                      suffix="+"
                      shouldAnimate={isInView}
                      delay={200}
                    />
                  </div>
                </div>
                <div className="border-t border-borderClr pt-4">
                  <div className="flex items-center gap-1.5 text-xs text-secondary mb-1.5">
                    <FolderGit2 size={13} className="text-accent" />
                    Repositories
                  </div>
                  <div className="text-3xl md:text-4xl font-heading font-bold text-primary">
                    <AnimatedCounter
                      target={gh.publicRepos}
                      suffix="+"
                      shouldAnimate={isInView}
                      delay={350}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-borderClr/80">
              <div className="flex items-center justify-between mb-3 text-xs text-muted">
                <span>Last 20 weeks</span>
                <div className="flex items-center gap-1">
                  <span>Less</span>
                  {[0, 1, 2, 3, 4].map((level) => (
                    <span
                      key={level}
                      className={`w-[9px] h-[9px] rounded-[2px] ${
                        level === 0
                          ? "bg-borderClr/50"
                          : level === 1
                            ? "bg-accent/25"
                            : level === 2
                              ? "bg-accent/45"
                              : level === 3
                                ? "bg-accent/70"
                                : "bg-accent"
                      }`}
                    />
                  ))}
                  <span>More</span>
                </div>
              </div>
              {contributions.length > 0 ? (
                <MiniHeatmap contributions={contributions} />
              ) : (
                <div className="h-14 flex items-center text-xs text-muted">
                  {isLoading
                    ? "Loading contribution graph..."
                    : "Contribution graph unavailable offline."}
                </div>
              )}
            </div>
          </div>

          <div className="bg-whiteSec border border-borderClr rounded-xs p-7 md:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-7">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xs border border-borderClr bg-bg flex items-center justify-center text-accent">
                    <SiLeetcode size={20} />
                  </div>
                  <div>
                    <h3 className="text-base font-heading font-bold text-primary">
                      LeetCode
                    </h3>
                    <span className="text-xs text-muted font-mono">
                      @gouravmalviya445
                    </span>
                  </div>
                </div>
                <a
                  href="https://leetcode.com/u/gouravmalviya445"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-secondary hover:text-accent transition-colors"
                >
                  Profile
                  <ExternalLink size={12} />
                </a>
              </div>

              <div className="flex items-center gap-5 mb-7">
                <div className="relative flex-shrink-0">
                  <ProgressRing
                    percentage={Math.round((lc.totalSolved / 3500) * 100)}
                    size={68}
                    strokeWidth={4}
                    color="#B76E4D"
                    delay={250}
                    shouldAnimate={isInView}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Trophy size={17} className="text-accent" />
                  </div>
                </div>
                <div>
                  <div className="text-xs text-secondary mb-0.5">
                    Problems solved
                  </div>
                  <div className="text-3xl md:text-4xl font-heading font-bold text-primary leading-none">
                    <AnimatedCounter
                      target={lc.totalSolved}
                      shouldAnimate={isInView}
                      delay={200}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3.5 mb-7">
                <DifficultyBar
                  label="Easy"
                  solved={lc.easySolved}
                  total={lc.totalSolved}
                  color="#4B8B5C"
                  delay={300}
                  shouldAnimate={isInView}
                />
                <DifficultyBar
                  label="Medium"
                  solved={lc.mediumSolved}
                  total={lc.totalSolved}
                  color="#B76E4D"
                  delay={450}
                  shouldAnimate={isInView}
                />
                <DifficultyBar
                  label="Hard"
                  solved={lc.hardSolved}
                  total={lc.totalSolved}
                  color="#111111"
                  delay={600}
                  shouldAnimate={isInView}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-5 border-t border-borderClr/80">
              <div className="flex items-center gap-2.5">
                <Target size={15} className="text-accent" />
                <div>
                  <span className="text-xs text-muted block">Acceptance</span>
                  <span className="text-sm font-mono font-semibold text-primary">
                    <AnimatedCounter
                      target={lc.acceptanceRate}
                      suffix="%"
                      shouldAnimate={isInView}
                      delay={500}
                    />
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Zap size={15} className="text-accent" />
                <div>
                  <span className="text-xs text-muted block">Submissions</span>
                  <span className="text-sm font-mono font-semibold text-primary">
                    <AnimatedCounter
                      target={lc.totalSubmissions}
                      suffix="+"
                      shouldAnimate={isInView}
                      delay={500}
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CodingStats;
