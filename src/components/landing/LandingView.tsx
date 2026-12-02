import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Sparkles,
  Lock,
  Globe,
  Cloud,
  Activity,
  Bell,
  CheckCircle2,
  ArrowRight,
  KeyRound,
  Box,
  FileSearch,
  AlertTriangle,
  ChevronDown,
  ShieldAlert,
  X,
  Key,
  Layers,
  Award,
  Terminal,
  ZoomIn,
  Mail,
  Copy,
  Check,
  ExternalLink,
  MessageSquarePlus,
  Code2,
  Zap,
  ArrowUp,
  Server,
  Shield
} from 'lucide-react';
import { api } from '../../api/client';

/**
 * High-performance IntersectionObserver + requestAnimationFrame Animated Counter
 * Zero external dependencies, smooth easeOutQuart curve
 */
interface AnimatedCounterProps {
  end: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  useGrouping?: boolean;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  end,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1600,
  useGrouping = true
}) => {
  const [displayValue, setDisplayValue] = useState<number>(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // easeOutQuart
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplayValue(end * eased);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(end);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hasAnimated, end, duration]);

  const formatted = displayValue.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping
  });

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

/**
 * Clean inline GitHub SVG icon
 */
const GitHubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

interface ShowcaseSlide {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  urlBar: string;
  icon: React.ComponentType<{ className?: string }>;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'overview',
    tabLabel: '全景态势控制台',
    badge: '全局可观测性',
    title: '一屏统览全网证书态势与自动化续签看板',
    subtitle: '直观聚合活跃 SSL 证书、临期风险预警、自动化任务流水线与实时执行审计记录，告别盲人摸象式运维。',
    image: '/screenshots/overview.webp',
    alt: '云签盾证书自动化控制台仪表概览界面，展示活跃SSL证书统计、证书到期续期看板与最近自动化执行日志',
    urlBar: 'https://ssl.ap1x.xyz/ · 仪表概览',
    icon: ShieldCheck,
    highlights: [
      '实时计算每一张证书的剩余有效期进度条，提前 30 天自动进入无感续签队列',
      '内置「证书在线体检」工具与一键任务创建入口，运维效率提升 10 倍以上',
      '完整留存每一次定时巡检与手动触发的执行耗时、触发来源与状态明细'
    ],
    metricLabel: '日常人工巡检工作量降低',
    metricValue: '99.2%'
  },
  {
    id: 'wizard',
    tabLabel: '3步多云跨面板编排',
    badge: '极简声明式向导',
    title: '单张证书并发推送至宝塔 Docker、云 CDN 与 K8s',
    subtitle: '摒弃繁琐易错的流程图连线！通过声明式 3 步向导，灵活组合面板、容器反代、公有云 CDN 与云原生集群。',
    image: '/screenshots/wizard.webp',
    alt: '云签盾声明式3步证书任务向导界面，支持同时配置宝塔面板、宝塔Docker网站、1Panel、阿里云DCDN与Kubernetes Secret部署目标',
    urlBar: 'https://ssl.ap1x.xyz/ · 声明式 3 步任务编排',
    icon: Layers,
    highlights: [
      '原生区分「宝塔传统站点」与「宝塔 Docker 容器网站」，精准调用对应接口并平滑热重载 Nginx',
      '支持泛域名证书一键批量绑定多站点，同时同步至阿里云全站加速 DCDN 与腾讯云 CDN',
      '云原生 K8s Secret 跨命名空间自动注入，无缝联动 Ingress TLS 规则更新'
    ],
    metricLabel: '单任务配置平均耗时',
    metricValue: '< 30 秒'
  },
  {
    id: 'pipeline',
    tabLabel: 'Live SSE 实时签发流',
    badge: '全链路透明可追溯',
    title: '毫秒级实时终端日志流 + 全球权威 DoH 广播预检',
    subtitle: '基于 Server-Sent Events 实时流式输出 ACME 交互、DNS TXT 写入、全球权威预检与多节点下发全过程。',
    image: '/screenshots/pipeline.webp',
    alt: '云签盾自动化证书签发实时SSE事件流终端界面，展示ACME初始化、DNS-01验证、全球DoH权威预检及多目标并行部署成功日志',
    urlBar: 'https://ssl.ap1x.xyz/ · Live SSE 实时流水线',
    icon: Terminal,
    highlights: [
      '写入 _acme-challenge 记录后自动轮询 Cloudflare / Google / AliDNS 权威节点，杜绝传播延迟导致失败',
      '四阶段可视化状态机（初始化 ➔ 私钥与 CSR ➔ DNS-01 验证 ➔ 签发与归档）一目了然',
      '验证完成后自动清理临时 DNS TXT 记录，保持域名解析表干净整洁'
    ],
    metricLabel: '全流程签发并热重载平均耗时',
    metricValue: '19.4 秒'
  },
  {
    id: 'certs',
    tabLabel: '全格式证书资产库',
    badge: '自研 ASN.1 引擎',
    title: 'AES-256-GCM 硬件级加密仓库与全格式一键导出',
    subtitle: '所有自动签发及归档的数字证书集中托管，支持 ECC P-256/P-384 与 RSA 算法，满足异构基础设施导出需求。',
    image: '/screenshots/certs.webp',
    alt: '云签盾SSL证书资产台账界面，展示泛域名与多域名EC256及RSA2048证书有效期、签发机构与一键多格式导出功能',
    urlBar: 'https://ssl.ap1x.xyz/ · 证书资产台账',
    icon: Award,
    highlights: [
      '私钥落盘前强制经由 AES-256-GCM 认证加密封装，杜绝明文泄露风险',
      '内置自研纯 ASN.1 DER 组装引擎，完美支持 ECC 与 RSA 证书一键导出 PEM / PFX (PKCS#12) / Nginx 格式',
      '卡片化直观展示主域名、备用 SAN 域名数量、CA 颁发机构与序列号指纹'
    ],
    metricLabel: '凭据与私钥密文保护强度',
    metricValue: 'AES-256'
  },
  {
    id: 'monitors',
    tabLabel: '全网 TLS 探针与 OCSP',
    badge: '7×24h 主动防御',
    title: '全网公网域名 TLS 探针矩阵、OCSP 装订与 CT 审计',
    subtitle: '即使外部站点证书未托管在本平台，亦可添加至全网探针进行 7×24h 握手检测、吊销核验与防劫持监控。',
    image: '/screenshots/monitors.webp',
    alt: '云签盾全网域名TLS探针监控界面，展示公网HTTPS站点证书剩余天数、OCSP正常装订状态、多地域探针矩阵与CT日志审计入口',
    urlBar: 'https://ssl.ap1x.xyz/ · 全网域名 TLS 探针',
    icon: Activity,
    highlights: [
      '深度解析 TLS 握手报文中的 OCSP Stapling 响应，实时鉴别「正常装订 / 未装订 / 已吊销」状态',
      '内置多地域分布式探针矩阵，跨区域并发核验 SHA-256 证书指纹一致性与握手延迟',
      '联动国际公共 CT 证书透明度账本，智能揪出未授权渠道签发的异常或仿冒证书'
    ],
    metricLabel: '跨地域并发探针巡检覆盖',
    metricValue: '7 × 24h'
  }
];

export const LandingView: React.FC = () => {
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [isShowcasePaused, setIsShowcasePaused] = useState<boolean>(false);
  const [lightboxSlide, setLightboxSlide] = useState<ShowcaseSlide | null>(null);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [tokenModalOpen, setTokenModalOpen] = useState(false);
  const [entryTokenInput, setEntryTokenInput] = useState('');
  const [verifyingToken, setVerifyingToken] = useState(false);
  const [tokenError, setTokenError] = useState<string | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [cloneCopied, setCloneCopied] = useState(false);

  const GITHUB_REPO_URL = 'https://github.com/tankeito/SSL-Mate';
  const GITHUB_RELEASES_URL = 'https://github.com/tankeito/SSL-Mate/releases';
  const GITHUB_ISSUES_URL = 'https://github.com/tankeito/SSL-Mate/issues';
  const GITHUB_AUTHOR_URL = 'https://github.com/tankeito';
  const CONTACT_EMAIL = 'tqd354@gmail.com';
  const GIT_CLONE_CMD = 'git clone https://github.com/tankeito/SSL-Mate.git';

  // Gentle auto-rotation for product showcase tabs unless hovered or lightbox open
  useEffect(() => {
    if (isShowcasePaused || lightboxSlide) return;
    const timer = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isShowcasePaused, lightboxSlide]);

  // Close lightbox on Escape key
  useEffect(() => {
    if (!lightboxSlide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxSlide(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxSlide]);

  const handleOpenConsole = () => {
    const savedEntryToken = sessionStorage.getItem('yqd_login_entry_token');
    if (savedEntryToken) {
      window.location.href = `/login?token=${encodeURIComponent(savedEntryToken)}`;
      return;
    }
    setTokenError(null);
    setEntryTokenInput('');
    setTokenModalOpen(true);
  };

  const handleVerifyTokenSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = entryTokenInput.trim();
    if (!trimmed) {
      setTokenError('请输入配置文件中设置的登录安全令牌 (LOGIN_TOKEN)');
      return;
    }
    setVerifyingToken(true);
    setTokenError(null);
    try {
      const res = await api.verifyLoginEntry(trimmed);
      if (res && res.valid) {
        sessionStorage.setItem('yqd_login_entry_token', trimmed);
        window.location.href = `/login?token=${encodeURIComponent(trimmed)}`;
      } else {
        setTokenError('安全入口令牌无效，访问已被安全策略拦截');
      }
    } catch (err: any) {
      setTokenError(err.message || '安全入口令牌校验失败，请确认配置文件中的 LOGIN_TOKEN');
    } finally {
      setVerifyingToken(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const handleCopyClone = async () => {
    try {
      await navigator.clipboard.writeText(GIT_CLONE_CMD);
      setCloneCopied(true);
      setTimeout(() => setCloneCopied(false), 2000);
    } catch {}
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentSlide = SHOWCASE_SLIDES[activeSlideIndex];

  const painPoints = [
    {
      painTitle: '90 天免费证书频繁过期焦虑',
      painDesc: '主流免费 SSL 证书有效期仅 90 天（CA/B 论坛已推动逐步缩短至 47 天），依靠人工日历提醒与手动续签极易遗忘，一旦过期即触发浏览器红字拦截与业务中断。',
      solutionTitle: '到期前 30 天全自动无感续签',
      solutionDesc: '云签盾内置 7×24 小时高精度 Cron 守护调度器，在证书剩余 30 天时自动触发 ACME 重签与多节点并发替换，真正实现“一次配置，终身免维护”。'
    },
    {
      painTitle: '多云、多面板与容器碎片化部署地狱',
      painDesc: '现代企业架构往往混合使用宝塔面板、宝塔 Docker 容器反代、1Panel、阿里云 CDN/DCDN、Kubernetes 集群与 SSH 裸机，手工逐台替换 PEM 与私钥耗时费力且极易出错。',
      solutionTitle: '一次签发，跨平台多目标并发推送与热重载',
      solutionDesc: '单张泛域名或多域名证书签发后，秒级并发同步至所有绑定的云厂商、运维面板、Docker 容器与服务器，并自动触发 Nginx / OpenResty 零停机平滑热重载。'
    },
    {
      painTitle: '传统自动化工具连线流程图繁琐易败',
      painDesc: '传统图形化 DAG 连线编排工具学习成本高、节点易连错，且在 DNS TXT 记录尚未全球同步时盲目请求 CA 验证，频繁触发 Let\'s Encrypt 速率限制导致签发失败。',
      solutionTitle: '声明式 3 步向导 + 全球多源 DoH 权威预检',
      solutionDesc: '首创极简 3 步式任务向导，30 秒完成流水线建模；内置 Google、Cloudflare、阿里、腾讯多源 DNS-over-HTTPS (DoH) 权威广播预检，确认全球生效后再通知 CA 核验。'
    },
    {
      painTitle: '散落证书缺乏主动监控与幽灵签发审计',
      painDesc: '线上数十个业务子域名分散在不同部门与云账号下，无法统一掌控各端口 TLS 握手延迟、OCSP 装订状态，更难以察觉外部未授权签发的仿冒证书。',
      solutionTitle: '全网 TLS 探针矩阵 + CT 证书透明度审计',
      solutionDesc: '提供多地域分布式 TLS 探针矩阵，实时巡检任意公网端口证书链与过期时间；结合公共 CT 日志扫描，自动甄别非本平台签发的异常证书并即时推送告警。'
    }
  ];

  const features = [
    {
      icon: ShieldCheck,
      badge: 'RFC 8555 标准',
      title: '多 CA 机构自动化签发引擎',
      desc: '原生支持 Let\'s Encrypt、ZeroSSL、Google Trust Services 及自定义 EAB 企业级 CA。全面支持单域名、多域名 (SAN) 与泛域名 (*.domain.com) 证书，提供 ECC P-256/P-384 与 RSA 高强度算法。'
    },
    {
      icon: Globe,
      badge: '100% 验证通过率',
      title: '智能 DNS-01 / HTTP-01 双模验证',
      desc: '深度集成阿里云 DNS、腾讯云 DNSPod、Cloudflare、华为云 DNS API，同时内置独立 HTTP-01 验证网关。配合全球权威 DoH 节点轮询预检，彻底消除解析传播延迟导致的校验失败。'
    },
    {
      icon: Box,
      badge: '全生态覆盖',
      title: '宝塔面板 / 宝塔 Docker / 1Panel 直连',
      desc: '不仅支持宝塔传统站点与 1Panel 网站一键部署，更针对宝塔 Docker 容器应用反代站点提供专属原生适配，自动同步宝塔证书夹并触发容器反代 Nginx 平滑热重载。'
    },
    {
      icon: Cloud,
      badge: '多云与云原生',
      title: 'CDN / K8s Secret / SSH 主机同步',
      desc: '无缝对接阿里云 CDN 与全站加速 DCDN、腾讯云 CDN、Cloudflare Custom SSL、雷池 SafeLine WAF、Kubernetes TLS Secret 注入，以及远程 SSH/SFTP 自动上传重载。'
    },
    {
      icon: Activity,
      badge: '7×24h 主动监测',
      title: '全网域名 TLS 探针与 OCSP 嗅探',
      desc: '无需将证书托管在本平台即可对任意公网 HTTPS 域名与自定义端口发起 7×24h 巡检。自动解析证书链完整性、OCSP Stapling 装订状态与跨地域真实握手延迟。'
    },
    {
      icon: FileSearch,
      badge: '防伪与防劫持',
      title: 'CT 证书透明度日志防伪监控',
      desc: '对接国际公开 Certificate Transparency 账本，智能交叉比对云签盾本地资产序列号，一旦发现您的域名存在未知外部渠道签发的证书，立即高亮标记并触发防劫持告警。'
    },
    {
      icon: Bell,
      badge: '多通道秒级触达',
      title: '钉钉 / 飞书 / 企微 / Telegram 告警',
      desc: '内置加签校验的企业级告警引擎，支持钉钉机器人、飞书机器人、企业微信、Telegram Bot、SMTP 邮件及自定义 Webhook，续签结果与临期预警第一时间触达团队。'
    },
    {
      icon: Lock,
      badge: '零信任安全架构',
      title: 'AES-256-GCM 密文与安全入口防护',
      desc: '所有 API Secret、SSH 私钥与证书私钥均采用 AES-256-GCM 硬件级加密存储；配备登录安全入口 Token 拦截、AuthMate OIDC 单点登录、TOTP 2FA 与 PBKDF2 全量加密灾备。'
    }
  ];

  const deployTargetsList = [
    { name: '宝塔 Linux 面板站点', tag: '面板直连', desc: '自动上传至宝塔证书夹并绑定站点 HTTPS，支持泛域名多站批量部署' },
    { name: '宝塔 Docker 网站/容器', tag: '容器反代', desc: '专为宝塔 Docker 应用商店与容器反代项目打造，自动更新容器站点 SSL 并热重载' },
    { name: '1Panel 现代化面板', tag: '面板直连', desc: '通过 1Panel API 自动创建/更新证书并关联至目标网站组' },
    { name: '阿里云 CDN / DCDN', tag: '公有云', desc: '自动同步证书至阿里云证书中心并为 CDN 或全站加速 DCDN 域名开启 HTTPS' },
    { name: '腾讯云 CDN / 边缘安全', tag: '公有云', desc: '基于腾讯云 API v3 签名协议，全自动更新加速域名 SSL 证书配置' },
    { name: 'Cloudflare Custom SSL', tag: '全球边缘', desc: '通过 Cloudflare Zone API 自动上传并平滑替换边缘节点自定义 SSL 证书' },
    { name: 'Kubernetes TLS Secret', tag: '云原生', desc: '原子更新指定 Namespace 下的 kubernetes.io/tls Secret 并联动 Ingress 规则' },
    { name: '雷池 SafeLine WAF', tag: '安全网关', desc: '对接长亭雷池 Web 应用防火墙 API，自动更新防护站点 HTTPS 证书' },
    { name: 'SSH 远程 Linux 主机', tag: '通用服务器', desc: '通过 SSH/SFTP 安全分发 fullchain.pem 与 privkey.pem 并执行平滑重载命令' },
    { name: '通用 Webhook / 本地目录', tag: '开放集成', desc: '支持宿主机挂载目录直写，或以标准 JSON Payload 推送至内部自研网关' }
  ];

  const faqs = [
    {
      q: '云签盾是什么？它主要解决企业和开发者的什么问题？',
      a: '云签盾是一套开源、轻量、企业级的全自动 SSL/TLS 证书生命周期管理与多云部署平台。随着免费 SSL 证书有效期只有 90 天（未来行业标准更将缩短至 47 天），依靠人工申请、下载、跨多台服务器手动替换极易遗漏并导致 HTTPS 过期故障。云签盾通过声明式 3 步配置，全自动完成 ACME 签发、全球 DoH 权威预检、跨平台一键热重载部署以及 7×24 小时域名探针监控，实现零人工干预的证书管理。'
    },
    {
      q: '如果我的网站运行在宝塔面板的 Docker 容器里，云签盾能自动部署证书吗？',
      a: '完全支持！针对宝塔面板中「传统 PHP/静态站点」与「Docker 容器反代网站」底层管理接口不同的痛点，云签盾专门提供了独立的【宝塔面板】与【宝塔 Docker】两类部署目标。无论您的业务运行在普通 Nginx 站点还是宝塔 Docker 容器应用中，都能一键自动更新证书并平滑热重载 Nginx。'
    },
    {
      q: '云签盾支持申请通配符（泛域名 *.domain.com）证书并分发到多台服务器吗？',
      a: '支持！您只需在新建任务的第 1 步填写 `*.domain.com` 和 `domain.com`，绑定对应的 DNS API 凭据（阿里云、腾讯云、Cloudflare、华为云等），并在第 2 步同时添加多个部署目标（如宝塔面板、宝塔 Docker、1Panel、阿里云 DCDN、K8s Secret、SSH 主机）。单次签发后系统将自动并行推送至所有目标节点。'
    },
    {
      q: '为什么直接访问 /login 登录页面会被拦截？管理员如何安全登录？',
      a: '为防止公网自动化扫描器与暴力破解工具针对后台发起撞库攻击，云签盾内置了「安全登录入口令牌（LOGIN_TOKEN）」防护网关。直接访问裸 `/login` 地址会被系统以 HTTP 403 状态阻断；管理员可通过配置文件 `.env` 中设定的安全入口参数访问，或点击本页右上角「控制台安全入口」验证令牌后进入登录界面。'
    },
    {
      q: '如何私有化部署云签盾？支持 Docker 一键启动吗？',
      a: '云签盾已完整开源在 GitHub（github.com/tankeito/SSL-Mate），提供开箱即用的 Docker Compose 与源码部署方案，单容器内存占用仅约 60MB，无需额外部署臃肿的外部数据库，3 分钟即可在任意 Linux 服务器或 NAS 上完成私有化搭建。'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-emerald-500/20 selection:text-emerald-700">
      {/* Fixed Top Official Header (Always pinned to top on both Mobile & PC) */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <a href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 flex items-center justify-center shadow-md shadow-emerald-500/25 text-white group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-xl font-black tracking-tight text-slate-900">
                  云签盾
                </span>
                <span className="text-[10px] sm:text-xs px-2 py-0.5 rounded-full font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  v1.2.0 Enterprise
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                全自动 SSL/TLS 证书生命周期管理与多云部署平台
              </p>
            </div>
          </a>

          {/* Navigation Anchor Links (PC) */}
          <nav aria-label="主导航" className="hidden xl:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#showcase" className="hover:text-emerald-600 transition-colors">产品实机预览</a>
            <a href="#pain-points" className="hover:text-emerald-600 transition-colors">核心解决痛点</a>
            <a href="#features" className="hover:text-emerald-600 transition-colors">功能矩阵</a>
            <a href="#workflow" className="hover:text-emerald-600 transition-colors">3步架构</a>
            <a href="#ecosystem" className="hover:text-emerald-600 transition-colors">部署生态</a>
            <a href="#faq" className="hover:text-emerald-600 transition-colors">常见问题</a>
            <a href="#contact" className="hover:text-emerald-600 transition-colors">开源与联系</a>
          </nav>

          {/* Right Actions: GitHub Link + Security Console Entrance */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 w-9 h-9 sm:w-auto sm:h-auto sm:px-3 sm:py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 hover:text-slate-900 text-xs font-bold border border-slate-200/80 transition-all active:scale-95"
              title="访问 GitHub 开源仓库 (tankeito/SSL-Mate)"
              aria-label="访问 GitHub 开源仓库"
            >
              <GitHubIcon className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">GitHub</span>
            </a>

            <button
              onClick={handleOpenConsole}
              className="inline-flex items-center justify-center gap-2 w-9 h-9 sm:w-auto sm:h-auto sm:px-4 sm:py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-emerald-600/20 transition-all active:scale-95"
              title="控制台安全入口"
              aria-label="控制台安全入口"
            >
              <KeyRound className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">控制台安全入口</span>
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Quick Anchor Sub-nav */}
        <nav
          aria-label="移动端快捷导航"
          className="xl:hidden border-t border-slate-100 bg-slate-50/95 px-3 py-2 flex items-center justify-start sm:justify-around gap-2 text-xs font-semibold text-slate-600 overflow-x-auto whitespace-nowrap"
        >
          <a href="#showcase" className="px-2 py-0.5 rounded-md hover:bg-emerald-50 hover:text-emerald-700">实机预览</a>
          <a href="#pain-points" className="px-2 py-0.5 rounded-md hover:bg-emerald-50 hover:text-emerald-700">解决痛点</a>
          <a href="#features" className="px-2 py-0.5 rounded-md hover:bg-emerald-50 hover:text-emerald-700">功能矩阵</a>
          <a href="#workflow" className="px-2 py-0.5 rounded-md hover:bg-emerald-50 hover:text-emerald-700">3步架构</a>
          <a href="#ecosystem" className="px-2 py-0.5 rounded-md hover:bg-emerald-50 hover:text-emerald-700">部署生态</a>
          <a href="#faq" className="px-2 py-0.5 rounded-md hover:bg-emerald-50 hover:text-emerald-700">常见问题</a>
          <a href="#contact" className="px-2 py-0.5 rounded-md hover:bg-emerald-50 hover:text-emerald-700">开源与联系</a>
        </nav>
      </header>

      {/* Main Content with Top Padding for Fixed Header */}
      <main className="flex-1 pt-24 xl:pt-16">
        {/* Hero Section (Light Theme + Real Product Hero Visual + Animated Metrics) */}
        <section className="relative overflow-hidden pt-8 pb-14 sm:pt-14 sm:pb-20 bg-gradient-to-b from-emerald-50/70 via-white to-slate-50 border-b border-slate-200/80">
          {/* Soft Light Ambient Glow */}
          <div className="absolute -top-28 left-1/2 -translate-x-1/2 w-[960px] h-[440px] bg-gradient-to-tr from-emerald-200/40 via-teal-100/40 to-cyan-100/40 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
              {/* Left Column: Value Proposition & Primary Actions */}
              <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold shadow-2xs">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>RFC 8555 (ACME) 标准引擎 · 终结 90 天证书频繁过期焦虑</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[46px] font-black tracking-tight text-slate-900 leading-[1.18]">
                  云签盾 — 企业级全自动
                  <span className="block mt-1.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
                    SSL 证书生命周期管理平台
                  </span>
                </h1>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  告别繁琐连线流程图与人工替换证书！通过声明式 3 步向导，全自动完成 <strong className="text-slate-900">DNS-01 权威验证</strong>、<strong className="text-slate-900">多 CA 免费申请签发</strong>与<strong className="text-slate-900">到期前 30 天无感续签</strong>，秒级并发部署至<strong className="text-slate-900">宝塔面板、宝塔 Docker、1Panel、阿里云 DCDN、Kubernetes 及 SSH 主机</strong>。
                </p>

                {/* Key Highlights Pills */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-0.5 text-xs font-semibold text-slate-700">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 支持泛域名 *.domain.com
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 全球 DoH 权威传播预检
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 7×24h 全网 TLS 探针与 OCSP
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200/90 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> CT 证书透明度防伪审计
                  </span>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
                  <button
                    onClick={handleOpenConsole}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-lg shadow-emerald-600/20 transition-all active:scale-95"
                  >
                    <ShieldCheck className="w-5 h-5" />
                    <span>进入云签盾控制台</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#showcase"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm border border-slate-200 shadow-xs transition-all"
                  >
                    <ZoomIn className="w-4 h-4 text-emerald-600" />
                    <span>查看产品实机截图</span>
                  </a>
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-xs transition-all"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>开源仓库 Star</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Authentic Product Console Screenshot Showcase */}
              <div className="lg:col-span-6 relative">
                {/* Floating Live Status Badge (Top Right) */}
                <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur-md border border-emerald-200 shadow-lg shadow-emerald-900/5 absolute -top-4 right-4 z-20">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs font-bold text-slate-800">
                    全自动续签与多端热重载 · <span className="text-emerald-600">19.4s 完成</span>
                  </span>
                </div>

                {/* Browser Window Frame with Real Product Screenshot */}
                <div
                  onClick={() => setLightboxSlide(SHOWCASE_SLIDES[0])}
                  className="group cursor-pointer rounded-2xl sm:rounded-3xl bg-white border border-slate-200/90 shadow-2xl shadow-slate-300/60 overflow-hidden transition-all duration-300 hover:border-emerald-300 hover:shadow-emerald-600/10"
                >
                  {/* Browser Top Chrome */}
                  <div className="px-4 py-2.5 bg-slate-100/90 border-b border-slate-200/80 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    </div>
                    <div className="flex-1 max-w-xs mx-auto px-3 py-1 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center gap-1.5 text-[11px] text-slate-500 font-mono truncate">
                      <Lock className="w-3 h-3 text-emerald-600 shrink-0" />
                      <span className="truncate">云签盾 · 证书自动化控制台实景</span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 group-hover:text-emerald-700 shrink-0">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">放大预览</span>
                    </span>
                  </div>

                  {/* Real High-Res Screenshot */}
                  <div className="relative bg-slate-50 overflow-hidden">
                    <img
                      src="/screenshots/overview.webp"
                      alt="云签盾企业级全自动SSL证书管理控制台真实运行界面"
                      width={1440}
                      height={900}
                      fetchPriority="high"
                      decoding="async"
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                    />
                  </div>
                </div>

                {/* Floating Security Pill (Bottom Left) */}
                <div className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-lg shadow-slate-900/5 absolute -bottom-4 left-4 z-20">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">AES-256-GCM 硬件级密文保险箱</div>
                    <div className="text-[11px] text-slate-500">OCSP 装订实时嗅探 · CT 日志防劫持预警</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dynamic Animated Metrics Strip */}
            <div className="mt-14 sm:mt-16 pt-10 border-t border-slate-200/80 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:border-emerald-200 transition-colors text-center">
                <div className="text-2xl sm:text-4xl font-black text-emerald-600 tracking-tight">
                  <AnimatedCounter end={100} suffix="%" />
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-slate-800 mt-1.5">全自动无感续签率</div>
                <div className="text-[11px] text-slate-500 mt-0.5">到期前 30 天自动触发重签与替换</div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:border-emerald-200 transition-colors text-center">
                <div className="text-2xl sm:text-4xl font-black text-teal-600 tracking-tight">
                  <AnimatedCounter end={19.4} decimals={1} suffix="s" />
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-slate-800 mt-1.5">极速签发与多端热重载</div>
                <div className="text-[11px] text-slate-500 mt-0.5">含全球 DoH 权威预检与并发下发</div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:border-emerald-200 transition-colors text-center">
                <div className="text-2xl sm:text-4xl font-black text-emerald-600 tracking-tight">
                  <AnimatedCounter end={10} suffix="+ 生态" />
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-slate-800 mt-1.5">跨云跨面板部署目标</div>
                <div className="text-[11px] text-slate-500 mt-0.5">宝塔 / Docker / 1Panel / CDN / K8s</div>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:border-emerald-200 transition-colors text-center">
                <div className="text-2xl sm:text-4xl font-black text-teal-600 tracking-tight">
                  <AnimatedCounter end={8760} suffix="h" />
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-slate-800 mt-1.5">全年 7×24h 守护巡检</div>
                <div className="text-[11px] text-slate-500 mt-0.5">TLS 探针矩阵 + CT 证书透明度审计</div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Real Product Screenshot Tour (#showcase) */}
        <section
          id="showcase"
          className="scroll-mt-24 py-16 sm:py-24 bg-white border-b border-slate-200/80"
          onMouseEnter={() => setIsShowcasePaused(true)}
          onMouseLeave={() => setIsShowcasePaused(false)}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                <Zap className="w-3.5 h-3.5 text-emerald-600" />
                <span>真实系统界面导览</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
                所见即所得，沉浸式体验五大核心工作流
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                拒绝概念图与繁琐配置，每一帧均来自云签盾生产级控制台真实运行界面，点击任意画面可全屏高清检视细节。
              </p>
            </div>

            {/* Interactive 5-Tab Bar */}
            <div className="mt-10 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2">
              {SHOWCASE_SLIDES.map((slide, idx) => {
                const Icon = slide.icon;
                const isActive = idx === activeSlideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlideIndex(idx)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all shrink-0 border ${
                      isActive
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 border-slate-200/90'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-600'}`} />
                    <span>{slide.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Showcase Split Content: Left Product Story + Right Real Screenshot */}
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-50/80 border border-slate-200/90 rounded-3xl p-5 sm:p-8">
              {/* Left Description */}
              <div className="lg:col-span-5 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                  <span>0{activeSlideIndex + 1} / 0{SHOWCASE_SLIDES.length}</span>
                  <span>·</span>
                  <span>{currentSlide.badge}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                  {currentSlide.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {currentSlide.subtitle}
                </p>

                <ul className="space-y-3 pt-1">
                  {currentSlide.highlights.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-200/90 shadow-2xs">
                  <div>
                    <div className="text-[11px] text-slate-500 font-medium">{currentSlide.metricLabel}</div>
                    <div className="text-lg font-black text-emerald-600 mt-0.5">{currentSlide.metricValue}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxSlide(currentSlide)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 transition-colors"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>全屏高清预览</span>
                  </button>
                </div>
              </div>

              {/* Right Browser Screenshot Frame */}
              <div className="lg:col-span-7">
                <div
                  onClick={() => setLightboxSlide(currentSlide)}
                  className="group cursor-pointer rounded-2xl bg-white border border-slate-200 shadow-xl shadow-slate-200/80 overflow-hidden hover:border-emerald-300 transition-all"
                >
                  <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200/80 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 truncate">
                      {currentSlide.urlBar}
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">点击放大</span>
                    </span>
                  </div>
                  <div className="bg-slate-50 overflow-hidden">
                    <img
                      key={currentSlide.image}
                      src={currentSlide.image}
                      alt={currentSlide.alt}
                      width={1440}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-cover animate-fadeIn transition-transform duration-500 group-hover:scale-[1.01]"
                    />
                  </div>
                </div>

                {/* Preload inactive screenshots lazily in hidden link hints only when browser is idle */}
                <div className="mt-3 flex items-center justify-center gap-2">
                  {SHOWCASE_SLIDES.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`切换至 ${s.tabLabel}`}
                      onClick={() => setActiveSlideIndex(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        i === activeSlideIndex ? 'w-8 bg-emerald-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Pain Points vs Solutions */}
        <section id="pain-points" className="scroll-mt-24 py-16 sm:py-24 bg-slate-50 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                为什么选择云签盾
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
                直击 HTTPS 证书运维四大核心痛点
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                告别传统人工记忆、繁琐脚本与跨平台手工复制粘贴，构建高可用、零失误的企业级证书自动化基础设施。
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              {painPoints.map((item, idx) => (
                <article
                  key={idx}
                  className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-2xs hover:shadow-md transition-shadow"
                >
                  {/* Pain Point */}
                  <div className="p-4 rounded-2xl bg-rose-50/90 border border-rose-200/80 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-rose-700">
                      <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                      <span>传统运维痛点 #{idx + 1}：{item.painTitle}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.painDesc}
                    </p>
                  </div>

                  {/* Solution */}
                  <div className="p-4 rounded-2xl bg-emerald-50/90 border border-emerald-200/90 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>云签盾解决方案：{item.solutionTitle}</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {item.solutionDesc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 4: Core Feature Matrix */}
        <section id="features" className="scroll-mt-24 py-16 sm:py-24 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                全栈能力矩阵
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
                集签发、部署、监控、审计于一体的安全中枢
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                从 ACME 底层协议交互到多云生产环境平滑热重载，每一处细节均按企业级高可靠标准打造。
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <article
                    key={idx}
                    className="rounded-3xl bg-slate-50/70 hover:bg-white border border-slate-200/90 p-6 flex flex-col justify-between hover:border-emerald-500/60 transition-all group shadow-2xs hover:shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                          {feat.badge}
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-900 mb-2">
                        {feat.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {feat.desc}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 5: 3-Step Declarative Workflow Architecture */}
        <section id="workflow" className="scroll-mt-24 py-16 sm:py-24 bg-slate-50 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                极简工程哲学
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
                声明式 3 步向导，30 秒打通全自动证书流水线
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                摒弃反人类的复杂节点连线图，将证书全生命周期浓缩为直观的 3 步声明式配置。
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-3xl bg-white border border-slate-200/90 p-7 relative shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-black text-sm flex items-center justify-center shadow-md shadow-emerald-600/20 mb-4">
                  01
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                  定义域名与 CA 签发策略
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  输入主域名与备用 SAN 域名（支持 `*.domain.com` 通配符泛域名），选择 Let&apos;s Encrypt、ZeroSSL 或 Google Trust Services 账户，指定 ECC P-256 或 RSA 密钥算法。
                </p>
              </div>

              <div className="rounded-3xl bg-white border border-slate-200/90 p-7 relative shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-teal-600 text-white font-black text-sm flex items-center justify-center shadow-md shadow-teal-600/20 mb-4">
                  02
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                  编排多云跨面板部署目标
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  自由勾选一个或多个部署节点（宝塔面板、宝塔 Docker、1Panel、阿里云 DCDN、腾讯云 CDN、K8s Secret、SSH 主机），签发后自动并行分发并执行平滑热重载。
                </p>
              </div>

              <div className="rounded-3xl bg-white border border-slate-200/90 p-7 relative shadow-2xs">
                <div className="w-10 h-10 rounded-xl bg-cyan-600 text-white font-black text-sm flex items-center justify-center shadow-md shadow-cyan-600/20 mb-4">
                  03
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                  设定临期自动续签与告警联动
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  开启到期前 30 天自动巡检无感续签策略，关联钉钉、飞书、企业微信或 Telegram 机器人，续期成功或异常均实时推送审计通知。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Multi-Cloud & Panel Deployment Ecosystem */}
        <section id="ecosystem" className="scroll-mt-24 py-16 sm:py-24 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                无缝对接主流生态
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
                支持 10+ 种主流运维面板、容器与云厂商一键部署
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                无论是国内主流的宝塔面板、宝塔 Docker 容器网站、1Panel、雷池 WAF、阿里云 DCDN，还是 Kubernetes 云原生集群，均可实现零停机证书热更新。
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {deployTargetsList.map((target, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-slate-50/70 hover:bg-white border border-slate-200/90 p-5 flex flex-col justify-between hover:border-emerald-500/50 shadow-2xs hover:shadow-md transition-all"
                >
                  <div>
                    <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/70 mb-2.5">
                      {target.tag}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-900 mb-1.5">
                      {target.name}
                    </h3>
                    <p className="text-[11px] text-slate-600 leading-relaxed">
                      {target.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: SEO FAQ Section */}
        <section id="faq" className="scroll-mt-24 py-16 sm:py-24 bg-slate-50 border-b border-slate-200/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-3 mb-12">
              <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                常见问题解答 (FAQ)
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
                关于云签盾 SSL 证书自动化平台
              </h2>
            </div>

            <div className="space-y-3.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-2xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:text-emerald-600 transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-4 h-4 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-emerald-600' : 'text-slate-400'}`} />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/50">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 8: Open Source & Contact Developer (#contact) */}
        <section id="contact" className="scroll-mt-24 py-16 sm:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                开源共建 · 联系作者
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900">
                拥抱开源生态，欢迎交流与技术合作
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                云签盾遵循 MIT 开源协议持续演进。如果您在使用中遇到问题、有定制化需求或希望参与贡献，欢迎随时通过以下方式联系我。
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: GitHub Open Source Repo */}
              <div className="rounded-3xl bg-slate-50 border border-slate-200/90 p-7 flex flex-col justify-between space-y-6 hover:border-emerald-300 transition-all shadow-2xs hover:shadow-md">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-sm">
                    <GitHubIcon className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-extrabold text-slate-900">GitHub 开源仓库</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      MIT License
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    获取完整前后端 TypeScript 源码、Docker Compose 一键部署脚本与详细运维文档。如果本项目对您有帮助，欢迎点亮一颗 Star ⭐ 支持！
                  </p>
                  <div className="text-xs font-mono text-slate-500 bg-white px-3 py-2 rounded-xl border border-slate-200/80 truncate">
                    github.com/tankeito/SSL-Mate
                  </div>
                </div>

                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all active:scale-95"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>访问 GitHub 仓库</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>

              {/* Card 2: Issues & Feature Requests */}
              <div className="rounded-3xl bg-slate-50 border border-slate-200/90 p-7 flex flex-col justify-between space-y-6 hover:border-emerald-300 transition-all shadow-2xs hover:shadow-md">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shadow-2xs">
                    <MessageSquarePlus className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-extrabold text-slate-900">需求建议与问题反馈</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                      社区共建
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    需要适配新的云厂商 DNS、CDN、WAF 网关或私有化运维面板？欢迎在 Issues 区提交 Feature Request 或 Bug 报告，也十分欢迎提交 PR。
                  </p>
                  <div className="flex items-center gap-2 text-xs text-slate-600 bg-white px-3 py-2 rounded-xl border border-slate-200/80">
                    <Code2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span className="truncate">维护者：<strong className="font-mono text-slate-800">@tankeito</strong></span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={GITHUB_ISSUES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm shadow-emerald-600/20 transition-all active:scale-95"
                  >
                    <span>提交 Issue 反馈</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={GITHUB_AUTHOR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition-colors"
                  >
                    作者主页
                  </a>
                </div>
              </div>

              {/* Card 3: Direct Email Contact */}
              <div className="rounded-3xl bg-slate-50 border border-slate-200/90 p-7 flex flex-col justify-between space-y-6 hover:border-emerald-300 transition-all shadow-2xs hover:shadow-md">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 border border-teal-200 flex items-center justify-center shadow-2xs">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-extrabold text-slate-900">联系我 · 技术交流</h3>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                      直达作者
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    无论是架构探讨、企业级私有化部署咨询，还是开源项目合作交流，都欢迎直接发送邮件与我取得联系。
                  </p>
                  <div className="flex items-center justify-between gap-2 bg-white px-3.5 py-2 rounded-xl border border-slate-200/80">
                    <span className="text-xs font-mono font-bold text-slate-800 truncate">{CONTACT_EMAIL}</span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 hover:text-emerald-700 shrink-0"
                    >
                      {emailCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{emailCopied ? '已复制' : '复制'}</span>
                    </button>
                  </div>
                </div>

                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('关于云签盾 SSL 证书管理平台的交流咨询')}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 transition-all active:scale-95"
                >
                  <Mail className="w-4 h-4" />
                  <span>发送邮件联系我</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Detailed Enterprise SEO Footer (Light Theme) */}
      <footer className="border-t border-slate-200/90 bg-slate-50 pt-14 sm:pt-16 pb-8 px-4 sm:px-6 lg:px-8 text-xs text-slate-600">
        <div className="max-w-7xl mx-auto">
          {/* Upper Multi-Column Directory Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-200/80">
            {/* Column 1: Brand Introduction, Security Standards & Git Quick Clone */}
            <div className="lg:col-span-4 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 text-white flex items-center justify-center shadow-md shadow-emerald-600/20 shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-slate-900 text-lg tracking-tight">云签盾</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      v1.2.0 Enterprise
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    全自动 SSL/TLS 证书生命周期管理与多云部署中枢
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed">
                致力于彻底终结 90 天证书频繁过期与跨平台手动部署痛点。基于 RFC 8555 (ACME) 协议与全球 DoH 权威传播预检，打通从自动申请签发、零停机热重载下发到全网 TLS 探针、OCSP 装订与 CT 日志防劫持审计的完整安全闭环。
              </p>

              {/* Compliance & Protocol Pills */}
              <div className="flex flex-wrap gap-1.5">
                {['RFC 8555 ACME', 'AES-256-GCM 密文', 'OIDC + PKCE', 'TOTP 2FA', 'MIT Open Source'].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2.5 py-1 rounded-lg bg-white border border-slate-200/90 text-[10px] font-bold text-slate-600 shadow-2xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Quick Clone Command Copy Box */}
              <div className="rounded-2xl bg-white border border-slate-200/90 px-2.5 py-2 flex items-center justify-between gap-2 shadow-2xs">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Terminal className="w-3.5 h-3.5 text-emerald-600 shrink-0 ml-0.5" />
                  <code className="text-[10px] xl:text-[10.5px] font-mono text-slate-700 truncate select-all">
                    {GIT_CLONE_CMD}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={handleCopyClone}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 text-[10px] font-bold transition-colors shrink-0"
                  title="复制 git clone 命令"
                >
                  {cloneCopied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{cloneCopied ? '已复制' : '复制'}</span>
                </button>
              </div>
            </div>

            {/* Column 2: Product Sections */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-emerald-600" />
                <span>产品导览</span>
              </h3>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <a href="#showcase" className="text-slate-600 hover:text-emerald-600 transition-colors inline-flex items-center gap-1.5 font-medium">
                    <span>实机界面导览</span>
                  </a>
                </li>
                <li>
                  <a href="#pain-points" className="text-slate-600 hover:text-emerald-600 transition-colors inline-flex items-center gap-1.5 font-medium">
                    <span>核心痛点与方案</span>
                  </a>
                </li>
                <li>
                  <a href="#features" className="text-slate-600 hover:text-emerald-600 transition-colors inline-flex items-center gap-1.5 font-medium">
                    <span>八大核心能力矩阵</span>
                  </a>
                </li>
                <li>
                  <a href="#workflow" className="text-slate-600 hover:text-emerald-600 transition-colors inline-flex items-center gap-1.5 font-medium">
                    <span>声明式 3 步架构</span>
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-slate-600 hover:text-emerald-600 transition-colors inline-flex items-center gap-1.5 font-medium">
                    <span>常见问题解答 (FAQ)</span>
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleOpenConsole}
                    className="text-emerald-700 hover:text-emerald-800 transition-colors inline-flex items-center gap-1 font-bold"
                  >
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>控制台安全入口</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Supported Ecosystem & Deployments */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5 text-emerald-600" />
                <span>支持的集成与部署生态</span>
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <div className="text-[11px] font-bold text-slate-800 mb-1">CA 签发机构 &amp; 验证引擎</div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    <a href="#ecosystem" className="hover:text-emerald-600 transition-colors">
                      Let&apos;s Encrypt · ZeroSSL · Google Trust · 阿里云 DNS · 腾讯云 DNSPod · Cloudflare · 华为云
                    </a>
                  </p>
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-800 mb-1">运维面板与容器反代</div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    <a href="#ecosystem" className="hover:text-emerald-600 transition-colors">
                      宝塔 Linux 面板 · 宝塔 Docker 网站 · 1Panel 面板 · 雷池 SafeLine WAF
                    </a>
                  </p>
                </div>
                <div>
                  <div className="text-[11px] font-bold text-slate-800 mb-1">云厂商 CDN &amp; 云原生底座</div>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    <a href="#ecosystem" className="hover:text-emerald-600 transition-colors">
                      阿里云 CDN / DCDN · 腾讯云 CDN · Cloudflare SSL · Kubernetes TLS Secret · SSH / Webhook
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Column 4: Open Source & Direct Contact */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-600" />
                <span>开源社区与联系作者</span>
              </h3>
              <ul className="space-y-2.5 text-xs">
                <li>
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-700 hover:text-emerald-600 transition-colors inline-flex items-center gap-2 font-semibold"
                  >
                    <GitHubIcon className="w-4 h-4 text-slate-800 shrink-0" />
                    <span>github.com/tankeito/SSL-Mate</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href={GITHUB_RELEASES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:text-emerald-600 transition-colors inline-flex items-center gap-2 font-medium"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>版本更新日志 (Release v1.2.0)</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href={GITHUB_ISSUES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:text-emerald-600 transition-colors inline-flex items-center gap-2 font-medium"
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>功能建议与问题反馈 (Issues)</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </li>
                <li>
                  <a
                    href={GITHUB_AUTHOR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:text-emerald-600 transition-colors inline-flex items-center gap-2 font-medium"
                  >
                    <Code2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span>作者 GitHub 主页 (@tankeito)</span>
                  </a>
                </li>
              </ul>

              {/* Direct Email Card inside Footer */}
              <div className="rounded-2xl bg-white border border-slate-200/90 p-3 flex items-center justify-between gap-2 shadow-2xs">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('关于云签盾 SSL 证书管理平台的交流咨询')}`}
                  className="inline-flex items-center gap-2 min-w-0 text-slate-700 hover:text-emerald-600 transition-colors"
                >
                  <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="font-mono font-bold text-xs truncate">{CONTACT_EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 text-[10px] font-bold transition-colors shrink-0"
                >
                  {emailCopied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{emailCopied ? '已复制' : '复制'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Middle Runtime Status & Security Guarantee Strip */}
          <div className="py-5 border-b border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white border border-slate-200/80 px-4 py-3 flex items-center gap-3 shadow-2xs">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold text-slate-800 truncate">7×24h 守护调度引擎在线运行</div>
                <div className="text-[10px] text-slate-500 truncate">到期前 30 天自动触发 ACME 重签与多端替换</div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/80 px-4 py-3 flex items-center gap-3 shadow-2xs">
              <div className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200/70 flex items-center justify-center shrink-0">
                <Activity className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold text-slate-800 truncate">全网 TLS 探针 · OCSP · CT 审计</div>
                <div className="text-[10px] text-slate-500 truncate">全球多源 DoH 权威预检保障 100% 校验成功率</div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200/80 px-4 py-3 flex items-center gap-3 shadow-2xs">
              <div className="w-7 h-7 rounded-xl bg-teal-50 text-teal-600 border border-teal-200/70 flex items-center justify-center shrink-0">
                <Lock className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold text-slate-800 truncate">零信任硬件级密文防护架构</div>
                <div className="text-[10px] text-slate-500 truncate">LOGIN_TOKEN 防爆破拦截 · AES-256-GCM 密文落盘</div>
              </div>
            </div>
          </div>

          {/* Bottom Legal, Sitemap, Tech Stack & Back-to-Top Bar */}
          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-center md:text-left">
              <span className="font-bold text-slate-700">© {new Date().getFullYear()} 云签盾 (ssl.ap1x.xyz)</span>
              <span className="text-slate-300">·</span>
              <span>
                Maintained by{' '}
                <a
                  href={GITHUB_AUTHOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-bold text-slate-700 hover:text-emerald-600 transition-colors"
                >
                  @tankeito
                </a>
              </span>
              <span className="text-slate-300">·</span>
              <span>Released under the MIT License</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="hidden sm:inline text-slate-400">
                Powered by React 19 · TypeScript · Tailwind CSS v4
              </span>
              <span className="hidden sm:inline text-slate-300">·</span>
              <a
                href="/sitemap.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
              >
                Sitemap XML
              </a>
              <span className="text-slate-300">·</span>
              <a
                href="/robots.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
              >
                Robots
              </a>
              <button
                type="button"
                onClick={handleScrollToTop}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 hover:border-emerald-200 font-bold shadow-2xs transition-all active:scale-95"
                aria-label="返回页面顶部"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>返回顶部</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* High-Resolution Screenshot Lightbox Modal */}
      {lightboxSlide && (
        <div
          onClick={() => setLightboxSlide(null)}
          className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl bg-white rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xl overflow-hidden animate-scaleUp"
          >
            <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                  {lightboxSlide.tabLabel}
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                  {lightboxSlide.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxSlide(null)}
                className="p-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-800 border border-slate-200 transition-colors shrink-0"
                aria-label="关闭大图预览"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-slate-100 max-h-[82vh] overflow-auto">
              <img
                src={lightboxSlide.image}
                alt={lightboxSlide.alt}
                width={1440}
                height={900}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      )}

      {/* Security Entrance Token Prompt Modal (Light Theme) */}
      {tokenModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-2xl space-y-5 relative">
            <button
              type="button"
              onClick={() => setTokenModalOpen(false)}
              className="absolute right-5 top-5 p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0">
                <Key className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-black text-slate-900">
                  安全登录入口校验
                </h3>
                <p className="text-xs text-slate-500">
                  云签盾已启用防攻击安全入口保护，请输入访问令牌
                </p>
              </div>
            </div>

            {tokenError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{tokenError}</span>
              </div>
            )}

            <form onSubmit={handleVerifyTokenSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  安全入口令牌 (LOGIN_TOKEN)
                </label>
                <input
                  type="password"
                  value={entryTokenInput}
                  onChange={(e) => setEntryTokenInput(e.target.value)}
                  placeholder="请输入配置文件中的 LOGIN_TOKEN"
                  autoFocus
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 font-mono text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
                  提示：您也可以直接通过书签访问 <code className="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-emerald-700">/login?token=您的令牌</code> 进入登录页。
                </p>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setTokenModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={verifyingToken}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all active:scale-95 disabled:opacity-50"
                >
                  {verifyingToken ? '校验中...' : '验证并进入登录页'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
