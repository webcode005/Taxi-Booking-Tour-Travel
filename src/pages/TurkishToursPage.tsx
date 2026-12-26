import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  ArrowUpRight,
  Check,
  Copy,
  Film,
  Instagram,
  MessageCircle,
  Share2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/images';
import { buildWhatsAppUrl, sanitizeUrl } from '../utils/validation';
import { SmartImage } from '../components/SmartImage';
import { PageEnter, Reveal } from '../components/MotionPrimitives';

const TURKISH_SERVICES = [
  {
    title: 'Mahé Adası Turları',
    description: 'Mahé Adası’nın en güzel plajlarını, manzara noktalarını ve turistik yerlerini keşfedin.',
  },
  {
    title: 'Özel Ada Turları',
    description: 'Aileniz, arkadaşlarınız veya çiftler için tamamen kişiye özel tur seçenekleri.',
  },
  {
    title: 'Havalimanı Transferleri',
    description: 'Havalimanından otelinize veya konaklama yerinize güvenli ve konforlu ulaşım.',
  },
  {
    title: 'Kruvaziyer Yolcularına Özel Turlar',
    description: 'Seyşeller’de geçirdiğiniz liman zamanını en iyi şekilde değerlendirin.',
  },
  {
    title: 'Bagaj Transferi',
    description: 'Valizlerinizi güvenli bir şekilde otelinize veya belirlenen adrese ulaştıralım.',
  },
];

export const TurkishToursPage: React.FC = () => {
  const { settings, instagramPosts, openBooking } = useApp();
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const igUrl = sanitizeUrl(settings.instagram_turkish_url, 'https://www.instagram.com/sytaxitours.tr/');
  const waUrl = buildWhatsAppUrl(
    settings.whatsapp_primary,
    'Merhaba SY Taxi Touring. Türkçe rehberli Seyşeller ada turu hakkında bilgi almak istiyorum.'
  );

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(igUrl, {
      width: 220,
      margin: 1,
      color: { dark: '#0B1F3A', light: '#FFFFFF' },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [igUrl]);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/turkish-tours`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'SY Taxi Touring — Türkçe Seyşeller Turları',
          text: 'Seyşeller’in eşsiz güzelliklerini Türkçe konuşan rehber eşliğinde keşfedin!',
          url: shareUrl,
        });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if user cancels native share sheet
    }
  };

  return (
    <PageEnter className="bg-white">
      {/* Turkish Hero */}
      <section className="relative min-h-[62vh] flex items-end bg-navy text-white overflow-hidden">
        <SmartImage
          src={IMAGES.beauVallonBeach}
          alt="Beau Vallon plajı ve turkuaz Seyşeller suları"
          eager
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy/92 via-navy/55 to-navy/25"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
          <p className="text-sm font-medium text-teal-200">SY Taxi Touring · Özel Türkçe Rehberlik</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-balance">
            Seyşeller’i Türkçe Keşfedin!
          </h1>
          <p className="mt-4 text-lg sm:text-xl font-medium text-sand max-w-2xl">
            Seyşeller’in eşsiz güzelliklerini Türkçe konuşan rehber eşliğinde keşfedin!
          </p>
          <p className="mt-4 text-base text-slate-100/90 max-w-2xl leading-relaxed">
            Mahé Adası’nın muhteşem plajlarını, doğal güzelliklerini, tarihi yerlerini ve saklı cennetlerini keşfetmek için size özel turlar sunuyoruz. Seyşeller tatiliniz boyunca konforlu ulaşım, kişiye özel ada turları ve unutulmaz deneyimler için bizimle iletişime geçin.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openBooking('Türkçe Rehberli Mahé Turu')}
              className="inline-flex items-center gap-2 rounded-xl bg-sun px-6 py-3.5 text-sm font-bold text-navy hover:bg-sun-hover transition-colors"
            >
              Turunuzu Rezerve Edin
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-ocean px-6 py-3.5 text-sm font-semibold text-white hover:bg-ocean-dark transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp ile Bize Ulaşın
            </a>
            <a
              href={igUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 backdrop-blur-xs px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <Instagram className="h-4 w-4" />
              Instagram’dan Bizi Takip Edin
            </a>
          </div>
        </div>
      </section>

      {/* Turkish Services List */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-navy">
            Türkçe Hizmetlerimiz
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Seyşeller tatilinizi dil bariyeri olmadan, konforlu ve güvenli özel araçlarımızla planlayın.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {TURKISH_SERVICES.map((svc, idx) => (
            <Reveal key={svc.title} delay={idx * 0.05} className="pt-5 border-t border-slate-200">
              <span className="font-mono text-xs text-ocean tabular-nums">0{idx + 1}</span>
              <h3 className="mt-1 font-display text-xl font-bold text-navy">{svc.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{svc.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Dedicated Instagram Integration & QR Code Section */}
      <section className="bg-sand/55 border-y border-sand-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold text-ocean">Instagram Entegrasyonu</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy">
                  {settings.instagram_turkish_handle || '@sytaxitours.tr'}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed">
                  Güncel ada turu fotoğraflarımızı, Reels videolarımızı ve misafirlerimizin paylaştığı Seyşeller anılarını doğrudan Türkçe Instagram hesabımızdan takip edebilirsiniz.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-semibold text-white hover:bg-navy-soft transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                  Bizi Takip Et
                </a>
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-navy/25 bg-white px-5 py-3 text-sm font-semibold text-navy hover:border-ocean transition-colors"
                >
                  Instagram’da Yaz
                </a>
                <button
                  type="button"
                  onClick={() => void handleShare()}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:border-ocean transition-colors"
                >
                  {copied ? <Check className="h-4 w-4 text-palm" /> : <Share2 className="h-4 w-4" />}
                  {copied ? 'Bağlantı Kopyalandı' : 'Sayfayı Paylaş'}
                </button>
              </div>

              {/* Scannable QR Code linking directly to the Instagram account */}
              <div className="inline-flex items-center gap-5 rounded-2xl bg-white p-4 border border-sand-border shadow-xs">
                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={`${settings.instagram_turkish_handle} Instagram QR kodu`}
                    className="h-28 w-28 rounded-lg"
                  />
                ) : (
                  <div className="h-28 w-28 rounded-lg bg-slate-100 flex items-center justify-center text-xs text-slate-400">
                    QR Kod
                  </div>
                )}
                <div className="max-w-[180px]">
                  <p className="font-display text-sm font-bold text-navy">QR Kodu Tara</p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Telefon kameranızla taratarak Türkçe tur Instagram sayfamıza anında ulaşın.
                  </p>
                  <a
                    href={igUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-ocean hover:underline"
                  >
                    <Copy className="h-3 w-3" />
                    Hesabı Aç
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Gallery / Reels Showcase */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              {instagramPosts.map((post, idx) => (
                <Reveal key={post.id} delay={idx * 0.05}>
                  <a
                    href={sanitizeUrl(post.permalink, igUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block relative overflow-hidden rounded-2xl aspect-[4/3] bg-slate-200"
                  >
                    <SmartImage
                      src={post.image_url || IMAGES.heroMaheCoast}
                      alt={post.caption_tr}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-transparent to-transparent" />
                    {post.media_type === 'reel' && (
                      <div className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-md bg-navy/75 backdrop-blur-xs px-2 py-1 text-[11px] font-medium text-white">
                        <Film className="h-3 w-3" />
                        <span>Reels</span>
                      </div>
                    )}
                    <p className="absolute bottom-3 left-3 right-3 text-xs sm:text-sm font-medium text-white leading-snug">
                      {post.caption_tr}
                    </p>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageEnter>
  );
};
