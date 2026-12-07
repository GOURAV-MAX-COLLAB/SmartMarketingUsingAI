import { useState } from 'react'
import { Sparkles, Copy, RefreshCw, CheckCircle, Instagram, Facebook, Twitter, MessageCircle } from 'lucide-react'

type Platform = 'Instagram' | 'Facebook' | 'Twitter' | 'WhatsApp'
type Tone = 'Professional' | 'Casual' | 'Exciting' | 'Friendly'

const PLATFORM_ICONS: Record<Platform, React.ReactNode> = {
  Instagram: <Instagram size={16} />,
  Facebook:  <Facebook size={16} />,
  Twitter:   <Twitter size={16} />,
  WhatsApp:  <MessageCircle size={16} />,
}

const CAPTIONS: Record<Platform, Record<Tone, string[]>> = {
  Instagram: {
    Professional: [
      "Elevating everyday experiences — one cup at a time. Our premium blend is crafted for those who appreciate quality. Visit us and taste the difference. #SmallBusiness #PremiumQuality",
      "Excellence isn't accidental. We source the finest ingredients and pair them with expert craftsmanship to bring you something truly special. #Artisan #QualityFirst",
    ],
    Casual: [
      "Hey you! Yes, YOU. Come try our new special — it's seriously SO good we can't keep it on the shelf 😍 Swing by today! #MustTry #LocalLove",
      "It's giving main character energy ✨ Our latest drop is here and it's everything. Tag a friend who needs to see this! 🙌 #Trending #FYP",
    ],
    Exciting: [
      "BIG NEWS! 🚨 Our most requested item is BACK and it's better than ever! Don't miss out — limited stock available! 🔥 #BackByPopularDemand #LimitedEdition",
      "This is NOT a drill! 🎉 We just launched something you've been waiting for. First 20 customers get a FREE surprise! Run, don't walk! #FlashLaunch",
    ],
    Friendly: [
      "Hey neighbours! 👋 We just want to say thank you for all the love lately. As our way of saying thanks, here's a little treat for you 💚 #CommunityLove",
      "Nothing makes us happier than seeing your smiling faces! Come on in — we have a warm welcome and even warmer treats waiting 😊 #LocalBusiness",
    ],
  },
  Facebook: {
    Professional: [
      "We're proud to serve our community with the highest standards in [your industry]. Whether you're a first-time visitor or a loyal regular, we're committed to exceeding your expectations every visit.",
      "Quality, consistency, and care — these are the values that drive everything we do. Stop by to experience the difference for yourself.",
    ],
    Casual: [
      "Guess what? The weekend is almost here and we have something special lined up! Who's stopping by? Drop a 👍 if you're coming!",
      "Fridays call for treats and we're here to deliver! Share this post to spread the love and bring a friend along 🎊",
    ],
    Exciting: [
      "FLASH SALE ALERT 🚨 For the next 24 hours only, enjoy 30% OFF everything in store! Share this with someone who needs to know!",
      "We're celebrating our anniversary and we want YOU to celebrate with us! Special deals, giveaways, and surprises all week long!",
    ],
    Friendly: [
      "We love our community and today we're giving a little back ❤️ Check in this weekend for a special surprise from us to you.",
      "Thank you to every single one of our wonderful customers. You make what we do so worthwhile. Here's a little appreciation from our team!",
    ],
  },
  Twitter: {
    Professional: [
      "Quality speaks for itself. Visit us this week and experience why we're the #1 choice for [industry] in your area. Book now → [link]",
      "Committed to excellence in every detail. Our team works tirelessly so you don't have to compromise. #SmallBiz #QualityService",
    ],
    Casual: [
      "not me refreshing our website because we just added something new 👀 go check it out before it sells out!",
      "us: we won't do another flash sale\nalso us: 🧵 FLASH SALE IN 10 MINUTES\n\nsorry not sorry 😂 #deals",
    ],
    Exciting: [
      "BREAKING: We just dropped something huge 🔥 First 10 to DM us 'YES' get it FREE. No joke. Clock is ticking ⏱️",
      "The collab you asked for is OFFICIALLY HERE 🙌 Tag the person you're bringing and share this NOW! #Launch",
    ],
    Friendly: [
      "Shoutout to every customer who's ever tagged us or left a review — you're the reason we do this 💚 Love you all.",
      "Small businesses run on community ❤️ Thank you for choosing local. It truly means the world to us.",
    ],
  },
  WhatsApp: {
    Professional: [
      "Dear valued customer, we're delighted to share our latest offerings with you. Please find the details below and don't hesitate to contact us for enquiries. We look forward to serving you.",
      "We wanted to personally reach out and share an exclusive offer available only to our loyal customers this week. Terms apply — reply to this message for details.",
    ],
    Casual: [
      "Hey! 👋 Just wanted to let you know we have something amazing in store this week. Come check us out — we know you'll love it!",
      "Quick heads up — we have a special deal running this weekend only! Show this message at the counter for your discount 🎉",
    ],
    Exciting: [
      "🚨 EXCLUSIVE FOR YOU! For the next 48 hours, our loyal customers get 25% OFF. Show this message to redeem. Limited time only!",
      "🎉 BIG ANNOUNCEMENT! We're running our biggest promotion of the year this weekend! Reply 'YES' to get your personal discount code!",
    ],
    Friendly: [
      "Hi there! 😊 We just wanted to check in and say thank you for your continued support. Here's a little something from us as our way of saying thanks!",
      "Hey friend! 👋 It's been a while and we miss you! Come visit us this week — there's a little surprise waiting for you at the counter.",
    ],
  },
}

export default function ContentGenerator() {
  const [platform, setPlatform] = useState<Platform>('Instagram')
  const [tone, setTone] = useState<Tone>('Casual')
  const [product, setProduct] = useState('')
  const [generating, setGenerating] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [captionIdx, setCaptionIdx] = useState(0)

  const generate = () => {
    setGenerating(true)
    setResult(null)
    setTimeout(() => {
      const options = CAPTIONS[platform][tone]
      const idx = captionIdx % options.length
      let txt = options[idx]
      if (product.trim()) {
        txt = txt.replace(/\[your industry\]/gi, product).replace(/\[industry\]/gi, product)
      }
      setResult(txt)
      setCaptionIdx(i => i + 1)
      setGenerating(false)
    }, 1600)
  }

  const regenerate = () => {
    setCaptionIdx(i => i + 1)
    generate()
  }

  const copy = () => {
    if (result) {
      navigator.clipboard.writeText(result)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const platforms: Platform[] = ['Instagram', 'Facebook', 'Twitter', 'WhatsApp']
  const tones: Tone[]         = ['Professional', 'Casual', 'Exciting', 'Friendly']

  return (
    <div className="p-8 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8 slide-up">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500/20 to-cyan-500/20 border border-teal-500/30 flex items-center justify-center">
          <Sparkles size={22} className="text-teal-400" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-white">AI Content Generator</h1>
          <p className="text-slate-500 text-sm">Create platform-ready captions and promotional posts instantly.</p>
        </div>
      </div>

      <div className="space-y-5 slide-up-d1">
        {/* Platform */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <label className="block text-sm font-semibold text-slate-300 mb-3">Platform</label>
          <div className="grid grid-cols-4 gap-2">
            {platforms.map(p => (
              <button
                key={p}
                onClick={() => setPlatform(p)}
                className={`flex flex-col items-center gap-1.5 py-3 rounded-xl border text-xs font-medium transition-all ${
                  platform === p
                    ? 'bg-teal-500/15 border-teal-500/40 text-teal-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
                }`}
              >
                {PLATFORM_ICONS[p]}
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Tone */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <label className="block text-sm font-semibold text-slate-300 mb-3">Content Tone</label>
          <div className="grid grid-cols-4 gap-2">
            {tones.map(t => {
              const colors: Record<Tone, string> = {
                Professional: 'teal', Casual: 'cyan', Exciting: 'orange', Friendly: 'emerald',
              }
              const c = colors[t]
              const active = tone === t
              return (
                <button
                  key={t}
                  onClick={() => setTone(t)}
                  className={`py-2.5 rounded-xl border text-xs font-semibold transition-all ${
                    active
                      ? `bg-${c}-500/15 border-${c}-500/40 text-${c}-300`
                      : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  {t}
                </button>
              )
            })}
          </div>
        </div>

        {/* Product/context */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <label className="block text-sm font-semibold text-slate-300 mb-2">Product / Context <span className="text-slate-600 font-normal">(optional)</span></label>
          <input
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/30 transition-all"
            placeholder="e.g. handmade candles, weekend brunch special, new arrivals…"
            value={product}
            onChange={e => setProduct(e.target.value)}
          />
        </div>

        {/* Generate button */}
        <button
          onClick={generate}
          disabled={generating}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 font-bold py-4 rounded-xl text-base hover:scale-[1.01] transition-all glow-teal disabled:opacity-60 disabled:scale-100"
        >
          {generating
            ? <><RefreshCw size={18} className="animate-spin" /> Generating…</>
            : <><Sparkles size={18} /> Generate Caption</>
          }
        </button>

        {/* Result */}
        {generating && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className="space-y-2">
              <div className="h-4 rounded shimmer" />
              <div className="h-4 rounded shimmer w-5/6" />
              <div className="h-4 rounded shimmer w-4/6" />
            </div>
          </div>
        )}

        {result && !generating && (
          <div className="bg-slate-900 border border-teal-500/30 rounded-2xl p-5 glow-teal-sm slide-up">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-teal-400 text-sm font-semibold">
                <Sparkles size={14} />
                AI Generated Caption
              </div>
              <div className="flex gap-2">
                <button onClick={regenerate} className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all" title="Regenerate">
                  <RefreshCw size={14} />
                </button>
                <button onClick={copy} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${copied ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white'}`}>
                  {copied ? <><CheckCircle size={12} /> Copied!</> : <><Copy size={12} /> Copy</>}
                </button>
              </div>
            </div>
            <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">{result}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-xs bg-slate-800 text-slate-500 px-2 py-1 rounded-lg">{platform}</span>
              <span className="text-xs bg-slate-800 text-slate-500 px-2 py-1 rounded-lg">{tone} tone</span>
              <span className="text-xs bg-slate-800 text-slate-500 px-2 py-1 rounded-lg">{result.length} characters</span>
            </div>
          </div>
        )}

        {/* Tips */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">AI Tips</div>
          <ul className="space-y-2 text-sm text-slate-400">
            <li className="flex gap-2"><span className="text-teal-500">•</span> Instagram posts with 3–5 hashtags get 29% more engagement.</li>
            <li className="flex gap-2"><span className="text-teal-500">•</span> Posts with questions in the caption get 2× more comments.</li>
            <li className="flex gap-2"><span className="text-teal-500">•</span> Include a clear call-to-action like "Visit us today" or "DM to order".</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
