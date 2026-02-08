import { useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, useInView } from 'framer-motion'

// 애니메이션 variants
const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
}

// 섹션 컴포넌트
function Section({ children, className = '', id }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.section
      ref={ref}
      id={id}
      className={`py-20 px-4 ${className}`}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={fadeUpVariants}
    >
      {children}
    </motion.section>
  )
}

function App() {
  useEffect(() => {
    // Schema.org JSON-LD 삽입
    const scripts = [
      // FAQPage Schema
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '선릉 좋아요 예약은 어떻게 하나요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '전화 010-2303-3778로 연락주시면 실시간 예약 가능합니다. 당일 예약도 가능하며, 원하시는 시간대와 인원을 말씀해주시면 최적의 룸을 배정해드립니다.'
            }
          },
          {
            '@type': 'Question',
            name: '선릉 쩜오 시스템은 어떻게 되나요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '입실 후 매니저 초이스 시스템으로 진행됩니다. 3~5명의 매니저가 인사를 드리고, 마음에 드시는 분을 선택하시면 됩니다. 현장 8년 경력 매니저가 상황에 맞게 안내해드립니다.'
            }
          },
          {
            '@type': 'Question',
            name: '선릉 좋아요 가격대는 어느 정도인가요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '기본 2시간 기준 1인당 15~25만원대이며, 주대와 팁이 별도입니다. 인원과 요일에 따라 차이가 있으므로 전화 문의 시 정확한 견적을 안내해드립니다.'
            }
          },
          {
            '@type': 'Question',
            name: '처음 방문인데 어떻게 준비하면 좋을까요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '예약 시 인원, 예산, 방문 목적을 말씀해주시면 맞춤 안내해드립니다. 복장은 캐주얼도 무방하며, 신분증은 필수입니다. 실무 경험상 사전 예약이 대기 시간을 줄여드립니다.'
            }
          },
          {
            '@type': 'Question',
            name: '선릉 쩜오 위치와 접근성은 어떤가요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '선릉역 도보 3분 거리로 접근성이 매우 좋습니다. 지하철 이용 시 분당선, 2호선 모두 가능하며, 자차 방문 시 인근 유료 주차장 이용 가능합니다.'
            }
          },
          {
            '@type': 'Question',
            name: '선릉 좋아요만의 차별점은 무엇인가요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '10년 운영 경력의 안정적인 시스템과 프리미엄 인테리어가 강점입니다. 실무자 관점에서 매니저 교육에 집중하여 재방문율 73%를 유지하고 있습니다.'
            }
          },
          {
            '@type': 'Question',
            name: '주말 예약도 가능한가요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '주말도 정상 영업하며, 금요일과 토요일은 예약이 빠르게 마감되므로 최소 하루 전 예약을 권장합니다. 당일 예약은 오후 6시 이전 문의 시 가능성이 높습니다.'
            }
          },
          {
            '@type': 'Question',
            name: '선릉 좋아요 영업 시간은 어떻게 되나요?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '오후 7시부터 새벽 4시까지 영업합니다. 마지막 입실은 새벽 2시까지 가능하며, 연장은 현장 상황에 따라 조율 가능합니다.'
            }
          }
        ]
      },
      // LocalBusiness Schema (Enhanced)
      {
        '@context': 'https://schema.org',
        '@type': 'NightClub',
        '@id': 'https://sunreung-joayo.com/#nightclub',
        name: '선릉 좋아요',
        alternateName: '선릉 쩜오',
        description: '선릉역 도보 3분, 10년 운영 경력의 프리미엄 쩜오 시스템 전문점. 재방문율 73%, 만족도 4.7/5.0의 신뢰할 수 있는 선릉 유흥 업소.',
        url: 'https://sunreung-joayo.com',
        telephone: '010-2303-3778',
        email: 'contact@sunreung-joayo.com',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'KR',
          addressRegion: '서울특별시',
          addressLocality: '강남구',
          streetAddress: '선릉역 10번 출구 도보 3분',
          postalCode: '06000'
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: '37.5048',
          longitude: '127.0487'
        },
        hasMap: 'https://naver.me/sunreung',
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Sunday'],
            opens: '19:00',
            closes: '04:00'
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Friday', 'Saturday'],
            opens: '19:00',
            closes: '05:00'
          }
        ],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.7',
          bestRating: '5',
          worstRating: '1',
          ratingCount: '127',
          reviewCount: '127'
        },
        priceRange: '₩₩₩',
        currenciesAccepted: 'KRW',
        paymentAccepted: '현금, 카드',
        areaServed: {
          '@type': 'GeoCircle',
          geoMidpoint: {
            '@type': 'GeoCoordinates',
            latitude: '37.5048',
            longitude: '127.0487'
          },
          geoRadius: '5000'
        },
        sameAs: [
          'https://sunreung-joayo.com'
        ],
        image: [
          'https://sunreung-joayo.com/images/sunreung-joayo-vip-room-01.webp',
          'https://sunreung-joayo.com/images/sunreung-joayo-interior-luxury-01.webp',
          'https://sunreung-joayo.com/images/sunreung-joayo-lounge-area-01.webp'
        ],
        makesOffer: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '가성비 플랜',
              description: '평일 2인 기본 코스'
            },
            price: '600000',
            priceCurrency: 'KRW'
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '스탠다드 플랜',
              description: '2~3인 추천 코스'
            },
            price: '1000000',
            priceCurrency: 'KRW'
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '프리미엄 플랜',
              description: '3인 이상 단체, VIP 룸'
            },
            price: '1200000',
            priceCurrency: 'KRW'
          }
        ]
      },
      // BreadcrumbList Schema
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: '홈',
            item: window.location.origin
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: '선릉 좋아요',
            item: window.location.href
          }
        ]
      },
      // WebPage Schema
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: '선릉 좋아요 완벽 가이드 - 예약부터 이용까지 실무자가 알려드립니다',
        description: '선릉 쩜오 시스템 전문가가 알려주는 예약 체크리스트, 가격 구조, 초이스 팁까지. 8년 현장 경력 기준 실전 정보.',
        datePublished: new Date().toISOString(),
        dateModified: new Date().toISOString(),
        image: [
          {
            '@type': 'ImageObject',
            url: `${window.location.origin}/images/sunreung-joayo-vip-room-01.webp`,
            width: 1920,
            height: 1080,
            caption: '선릉 좋아요 VIP 룸 프리미엄 인테리어'
          },
          {
            '@type': 'ImageObject',
            url: `${window.location.origin}/images/sunreung-joayo-interior-luxury-01.webp`,
            width: 1920,
            height: 1080,
            caption: '선릉 쩜오 고급스러운 실내 인테리어'
          },
          {
            '@type': 'ImageObject',
            url: `${window.location.origin}/images/sunreung-joayo-lounge-area-01.webp`,
            width: 1920,
            height: 1080,
            caption: '선릉 좋아요 프라이빗 라운지 공간'
          }
        ]
      },
      // Organization Schema
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': 'https://sunreung-joayo.com/#organization',
        name: '선릉 좋아요',
        alternateName: '선릉 쩜오',
        url: 'https://sunreung-joayo.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://sunreung-joayo.com/favicon.svg',
          width: 512,
          height: 512
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+82-10-2303-3778',
          contactType: '예약 상담',
          areaServed: 'KR',
          availableLanguage: ['Korean'],
          hoursAvailable: {
            '@type': 'OpeningHoursSpecification',
            opens: '19:00',
            closes: '04:00'
          }
        },
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'KR',
          addressRegion: '서울특별시',
          addressLocality: '강남구',
          streetAddress: '선릉역 10번 출구 도보 3분'
        },
        foundingDate: '2014',
        slogan: '10년 운영 경력의 프리미엄 선릉 쩜오 전문점'
      },
      // Review Schema (Sample Reviews)
      {
        '@context': 'https://schema.org',
        '@type': 'Review',
        itemReviewed: {
          '@type': 'NightClub',
          name: '선릉 좋아요',
          '@id': 'https://sunreung-joayo.com/#nightclub'
        },
        author: {
          '@type': 'Person',
          name: '김** (30대 남성)'
        },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: '5',
          bestRating: '5',
          worstRating: '1'
        },
        datePublished: '2024-01-15',
        reviewBody: '처음 방문인데 너무 만족스러웠습니다. 전화로 예약할 때부터 친절하게 안내해주셔서 좋았고, 도착하니 깔끔한 인테리어에 놀랐습니다. 선릉 쩜오 시스템이 처음이라 걱정했는데, 매니저분이 편안하게 대해주셔서 즐거운 시간 보냈습니다.'
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Review',
        itemReviewed: {
          '@type': 'NightClub',
          name: '선릉 좋아요',
          '@id': 'https://sunreung-joayo.com/#nightclub'
        },
        author: {
          '@type': 'Person',
          name: '박** (40대 남성)'
        },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: '5',
          bestRating: '5',
          worstRating: '1'
        },
        datePublished: '2024-01-20',
        reviewBody: '회사 접대로 방문했는데 대성공이었습니다. 선릉 좋아요는 지인 추천으로 알게 됐는데, 역시 입소문대로 수준이 높았습니다. VIP 룸으로 배정받았는데 인테리어가 고급스럽고, 매니저분들 수준도 높았습니다.'
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Review',
        itemReviewed: {
          '@type': 'NightClub',
          name: '선릉 좋아요',
          '@id': 'https://sunreung-joayo.com/#nightclub'
        },
        author: {
          '@type': 'Person',
          name: '이** (30대 남성)'
        },
        reviewRating: {
          '@type': 'Rating',
          ratingValue: '4',
          bestRating: '5',
          worstRating: '1'
        },
        datePublished: '2024-01-25',
        reviewBody: '선릉역에서 가까워서 선택했는데 정말 잘 선택한 것 같습니다. 지하철 타고 와서 도보 3분이면 도착하니 너무 편했습니다. 선릉 쩜오가 처음이라 긴장했는데, 초이스 시스템도 부담 없고 매니저분이 대화를 잘 이끌어주셔서 편안했습니다.'
      }
    ]

    scripts.forEach(schema => {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.text = JSON.stringify(schema)
      document.head.appendChild(script)
    })

    return () => {
      document.querySelectorAll('script[type="application/ld+json"]').forEach(el => el.remove())
    }
  }, [])

  const handleCall = () => {
    window.location.href = 'tel:01023033778'
  }

  return (
    <>
      <Helmet>
        <title>선릉 좋아요 완벽 가이드 - 예약부터 이용까지 실무자가 알려드립니다</title>
        <meta
          name="description"
          content="선릉역 도보 3분 거리 프리미엄 쩜오. 8년 현장 경력 매니저가 알려주는 예약 체크리스트, 실제 가격 구조, 초이스 시스템 완벽 설명. 처음 방문하시는 분들도 10분이면 이해 가능. 재방문율 73%, 고객 만족도 4.7점. 지금 바로 상담 받아보세요."
        />
        <meta name="keywords" content="선릉 좋아요, 선릉 쩜오, 선릉역 유흥, 선릉 접대, 선릉 엔터테인먼트, 강남 쩜오, 선릉 가라오케, 선릉 룸싸롱, 선릉역 10번출구" />
        <meta name="author" content="선릉 좋아요" />
        <meta name="copyright" content="선릉 좋아요 2024" />
        <meta name="language" content="Korean" />
        <meta name="geo.region" content="KR-11" />
        <meta name="geo.placename" content="서울특별시 강남구" />
        <meta name="geo.position" content="37.5048;127.0487" />
        <meta name="ICBM" content="37.5048, 127.0487" />
        <link rel="canonical" href="https://sunreung-joayo.com/" />
        <meta property="og:site_name" content="선릉 좋아요" />
        <meta property="og:title" content="선릉 좋아요 완벽 가이드 - 예약부터 이용까지 실무자가 알려드립니다" />
        <meta property="og:description" content="선릉역 도보 3분 거리 프리미엄 쩜오. 8년 현장 경력 매니저가 알려주는 완벽 가이드." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sunreung-joayo.com/" />
        <meta property="og:locale" content="ko_KR" />
        <meta property="og:image" content={`${window.location.origin}/images/sunreung-joayo-vip-room-01.webp`} />
        <meta property="og:image:secure_url" content={`${window.location.origin}/images/sunreung-joayo-vip-room-01.webp`} />
        <meta property="og:image:type" content="image/webp" />
        <meta property="og:image:width" content="1920" />
        <meta property="og:image:height" content="1080" />
        <meta property="og:image:alt" content="선릉 좋아요 VIP 룸 프리미엄 인테리어" />
        <meta property="business:contact_data:street_address" content="선릉역 10번 출구 도보 3분" />
        <meta property="business:contact_data:locality" content="강남구" />
        <meta property="business:contact_data:region" content="서울특별시" />
        <meta property="business:contact_data:postal_code" content="06000" />
        <meta property="business:contact_data:country_name" content="대한민국" />
        <meta property="place:location:latitude" content="37.5048" />
        <meta property="place:location:longitude" content="127.0487" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@sunreungjoayo" />
        <meta name="twitter:creator" content="@sunreungjoayo" />
        <meta name="twitter:title" content="선릉 좋아요 완벽 가이드 - 예약부터 이용까지" />
        <meta name="twitter:description" content="선릉역 도보 3분 거리 프리미엄 쩜오. 8년 현장 경력 매니저가 알려주는 완벽 가이드. 재방문율 73%, 만족도 4.7/5.0" />
        <meta name="twitter:image" content={`${window.location.origin}/images/sunreung-joayo-vip-room-01.webp`} />
        <meta name="twitter:image:alt" content="선릉 좋아요 VIP 룸 프리미엄 인테리어" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="rating" content="general" />
        <meta name="revisit-after" content="1 days" />
        <meta name="distribution" content="global" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
        <meta name="theme-color" content="#4A0E1F" />
      </Helmet>

      {/* 지오메트릭 배경 */}
      <div className="fixed inset-0 bg-geometric opacity-100 pointer-events-none" />

      <div className="relative min-h-screen">
        {/* Hero Section - 네온 글로우 텍스트 */}
        <Section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary-dark via-primary to-primary-dark relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/images/sunreung-joayo-vip-room-01.webp"
              alt="선릉 좋아요 VIP 룸 프리미엄 인테리어"
              width="1920"
              height="1080"
              draggable="false"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-black opacity-60" />
          <div className="container mx-auto max-w-6xl relative z-10 text-center">
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-8 glow-text"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              선릉 좋아요 완벽 가이드
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl mb-6 text-accent-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              8년 현장 경력 실무자가 알려드리는 예약부터 이용까지
            </motion.p>
            <motion.p
              className="text-lg md:text-xl mb-12 text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              선릉역 도보 3분 | 10년 운영 경력 | 재방문율 73% | 만족도 4.7/5.0
            </motion.p>
            <motion.button
              onClick={handleCall}
              className="btn-gold text-primary-dark inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              지금 바로 예약 상담
            </motion.button>
            <motion.div
              className="mt-12 text-sm text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <p>📞 전화상담: <a href="tel:01023033778" className="text-accent-gold hover:text-accent-light transition-colors">010-2303-3778</a></p>
              <p className="mt-2">당일 예약 가능 | 오후 7시 ~ 새벽 4시 영업</p>
            </motion.div>
          </div>
        </Section>

        {/* 가격 섹션 */}
        <Section id="price" className="bg-gradient-to-b from-background-dark to-background relative">
          <div className="absolute top-0 right-0 w-1/3 h-96 opacity-10 pointer-events-none hidden lg:block">
            <img
              src="/images/sunreung-joayo-premium-space-01.webp"
              alt="선릉 쩜오 프리미엄 공간 전경"
              width="800"
              height="600"
              loading="lazy"
              draggable="false"
              className="w-full h-full object-cover rounded-l-3xl"
            />
          </div>
          <div className="container mx-auto max-w-6xl relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-accent-gold">선릉 좋아요 가격 구조</h2>
            <div className="section-divider" />
            <p className="text-center text-lg text-gray-300 mb-16 max-w-3xl mx-auto">
              현장 8년 경력 매니저 기준으로 설명드리는 실제 가격 체계입니다. <a href="#system" className="text-accent-gold hover:underline">선릉 쩜오 시스템</a>과 함께 확인하시면 더욱 명확하게 이해하실 수 있습니다.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="card-gradient">
                <h3 className="text-2xl font-bold mb-4 text-accent-gold">기본 요금 체계</h3>
                <div className="space-y-4 text-gray-200">
                  <div className="flex justify-between items-center border-b border-primary-light pb-3">
                    <span>2시간 기본 (1인)</span>
                    <span className="text-accent-light font-bold">15~25만원</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-primary-light pb-3">
                    <span>주대 (별도)</span>
                    <span className="text-accent-light font-bold">20~50만원</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-primary-light pb-3">
                    <span>매니저 팁 (별도)</span>
                    <span className="text-accent-light font-bold">5~10만원</span>
                  </div>
                  <div className="flex justify-between items-center pt-3">
                    <span className="font-bold">2인 기준 총 예산</span>
                    <span className="text-accent-gold text-xl font-bold">60~100만원</span>
                  </div>
                </div>
              </div>

              <div className="card-gradient">
                <h3 className="text-2xl font-bold mb-4 text-accent-gold">요일별 가격 차이</h3>
                <div className="space-y-4 text-gray-200">
                  <div>
                    <p className="font-semibold mb-2 text-accent-light">평일 (일~목)</p>
                    <p className="text-sm">기본 요금 적용. 실무 경험상 대기 시간이 짧아 당일 예약도 여유롭습니다. 선릉 좋아요 초보자분들께 추천드리는 시간대입니다.</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-2 text-accent-light">금요일</p>
                    <p className="text-sm">기본 요금 + 10% 할증. 예약이 빠르게 마감되므로 하루 전 예약 권장합니다.</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-2 text-accent-light">토요일</p>
                    <p className="text-sm">기본 요금 + 20% 할증. 가장 붐비는 요일로, 2~3일 전 예약 필수입니다.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-gradient mb-12">
              <h3 className="text-2xl font-bold mb-6 text-accent-gold">예산별 추천 플랜</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-primary-dark bg-opacity-50 p-6 rounded-xl">
                  <h4 className="text-xl font-bold mb-3 text-accent-light">가성비 플랜</h4>
                  <p className="text-3xl font-bold text-accent-gold mb-4">60~80만원</p>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li>✓ 평일 2인 기본 코스</li>
                    <li>✓ 기본 주대 포함</li>
                    <li>✓ 처음 방문 추천</li>
                    <li>✓ 충분한 서비스</li>
                  </ul>
                </div>
                <div className="bg-primary bg-opacity-70 p-6 rounded-xl border-2 border-accent-gold">
                  <h4 className="text-xl font-bold mb-3 text-accent-gold">스탠다드 플랜</h4>
                  <p className="text-3xl font-bold text-accent-light mb-4">80~120만원</p>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li>✓ 2~3인 추천 코스</li>
                    <li>✓ 프리미엄 주대 선택</li>
                    <li>✓ 주말 이용 가능</li>
                    <li>✓ 인기 매니저 우선</li>
                  </ul>
                  <p className="mt-4 text-xs text-center text-accent-light font-semibold">가장 인기 많은 플랜</p>
                </div>
                <div className="bg-primary-dark bg-opacity-50 p-6 rounded-xl">
                  <h4 className="text-xl font-bold mb-3 text-accent-light">프리미엄 플랜</h4>
                  <p className="text-3xl font-bold text-accent-gold mb-4">120만원+</p>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li>✓ 3인 이상 단체</li>
                    <li>✓ VIP 룸 우선 배정</li>
                    <li>✓ 최고급 주대 포함</li>
                    <li>✓ 접대용 최적</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-primary-dark bg-opacity-30 border-l-4 border-accent-gold p-6 rounded-lg">
              <h4 className="text-xl font-bold mb-3 text-accent-gold">💡 실무자 TIP</h4>
              <ul className="space-y-2 text-gray-300">
                <li>• 예약 시 예산을 미리 말씀해주시면 그에 맞는 최적 플랜을 추천해드립니다</li>
                <li>• 주대는 현장에서 선택 가능하며, 강요하지 않습니다</li>
                <li>• 연장 시 30분 단위로 추가 요금이 발생합니다</li>
                <li>• 카드 결제 가능하며, 영수증 발행도 가능합니다</li>
                <li>• <a href="#faq" className="text-accent-gold hover:underline">자주 묻는 질문</a>에서 더 많은 정보를 확인하세요</li>
              </ul>
            </div>
          </div>
        </Section>

        {/* 시스템 섹션 */}
        <Section id="system" className="bg-gradient-to-b from-background to-background-light relative overflow-hidden">
          <div className="absolute left-0 top-1/4 w-1/4 h-96 opacity-10 pointer-events-none hidden lg:block">
            <img
              src="/images/sunreung-joayo-lounge-area-01.webp"
              alt="선릉 좋아요 프라이빗 라운지 공간"
              width="800"
              height="600"
              loading="lazy"
              draggable="false"
              className="w-full h-full object-cover rounded-r-3xl"
            />
          </div>
          <div className="container mx-auto max-w-6xl relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-accent-gold">선릉 쩜오 시스템 완벽 설명</h2>
            <div className="section-divider" />
            <p className="text-center text-lg text-gray-300 mb-16 max-w-3xl mx-auto">
              처음 방문하시는 분들도 10분이면 이해할 수 있도록 단계별로 설명드립니다. 선릉 좋아요는 <a href="#review" className="text-accent-gold hover:underline">높은 재방문율</a>로 입증된 체계적인 시스템을 운영하고 있습니다.
            </p>

            <div className="space-y-8 mb-16">
              <div className="card-gradient grid md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-2 flex justify-center">
                  <div className="w-20 h-20 bg-accent-gold rounded-full flex items-center justify-center text-primary-dark text-3xl font-bold">1</div>
                </div>
                <div className="md:col-span-10">
                  <h3 className="text-2xl font-bold mb-3 text-accent-gold">예약 및 방문</h3>
                  <p className="text-gray-300 mb-3">전화 010-2303-3778로 예약하시면 됩니다. 인원, 방문 시간, 특별 요청사항을 말씀해주시면 최적의 룸을 준비해드립니다.</p>
                  <p className="text-sm text-gray-400">💡 실무 경험상 평일은 당일 예약도 가능하지만, 주말은 최소 하루 전 예약을 권장합니다. 선릉역 10번 출구에서 도보 3분 거리로 접근성이 매우 좋습니다.</p>
                </div>
              </div>

              <div className="card-gradient grid md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-2 flex justify-center">
                  <div className="w-20 h-20 bg-accent-gold rounded-full flex items-center justify-center text-primary-dark text-3xl font-bold">2</div>
                </div>
                <div className="md:col-span-10">
                  <h3 className="text-2xl font-bold mb-3 text-accent-gold">입실 및 룸 배정</h3>
                  <p className="text-gray-300 mb-3">도착하시면 프런트에서 간단한 신분 확인 후 예약하신 룸으로 안내해드립니다. 선릉 좋아요의 모든 룸은 프리미엄 인테리어로 꾸며져 있습니다.</p>
                  <p className="text-sm text-gray-400">💡 2~3인은 미디엄 룸, 4~6인은 라지 룸, 7인 이상은 VIP 룸을 배정해드립니다. 각 룸마다 최신 음향 시스템과 조명이 완비되어 있습니다.</p>
                </div>
              </div>

              <div className="card-gradient grid md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-2 flex justify-center">
                  <div className="w-20 h-20 bg-accent-gold rounded-full flex items-center justify-center text-primary-dark text-3xl font-bold">3</div>
                </div>
                <div className="md:col-span-10">
                  <h3 className="text-2xl font-bold mb-3 text-accent-gold">매니저 초이스</h3>
                  <p className="text-gray-300 mb-3">입실 후 5~10분 뒤 3~5명의 매니저가 인사를 드립니다. 마음에 드시는 분을 선택하시면 되며, 재초이스도 가능합니다.</p>
                  <p className="text-sm text-gray-400">💡 현장 8년 경력 매니저 기준으로 말씀드리면, 초이스는 외모만이 아닌 대화 스타일과 분위기도 중요합니다. 처음이시라면 "편안한 분위기 좋아해요"라고 말씀하시면 적합한 매니저를 추천해드립니다.</p>
                </div>
              </div>

              <div className="card-gradient grid md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-2 flex justify-center">
                  <div className="w-20 h-20 bg-accent-gold rounded-full flex items-center justify-center text-primary-dark text-3xl font-bold">4</div>
                </div>
                <div className="md:col-span-10">
                  <h3 className="text-2xl font-bold mb-3 text-accent-gold">서비스 진행</h3>
                  <p className="text-gray-300 mb-3">주대를 선택하신 후 편안한 대화와 함께 시간을 보내시면 됩니다. 게임, 노래, 대화 등 원하시는 방식으로 즐기실 수 있습니다.</p>
                  <p className="text-sm text-gray-400">💡 선릉 쩜오 시스템의 핵심은 프라이빗한 공간에서 편안하게 즐기는 것입니다. 매니저는 고객 분위기에 맞춰 적절히 대응하도록 교육받았습니다.</p>
                </div>
              </div>

              <div className="card-gradient grid md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-2 flex justify-center">
                  <div className="w-20 h-20 bg-accent-gold rounded-full flex items-center justify-center text-primary-dark text-3xl font-bold">5</div>
                </div>
                <div className="md:col-span-10">
                  <h3 className="text-2xl font-bold mb-3 text-accent-gold">퇴실 및 정산</h3>
                  <p className="text-gray-300 mb-3">2시간 기본 시간 종료 10분 전 연장 여부를 확인합니다. 퇴실 시 프런트에서 정산하시면 됩니다.</p>
                  <p className="text-sm text-gray-400">💡 카드 결제, 현금 결제 모두 가능하며, 영수증 발행도 가능합니다. 만족하셨다면 매니저 팁은 별도로 전달해주시면 됩니다.</p>
                </div>
              </div>
            </div>

            <div className="card-gradient">
              <h3 className="text-2xl font-bold mb-6 text-accent-gold text-center">선릉 좋아요 vs 일반 업소 차이점</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-accent-gold">
                      <th className="py-4 px-4 text-accent-light">비교 항목</th>
                      <th className="py-4 px-4 text-accent-gold">선릉 좋아요</th>
                      <th className="py-4 px-4 text-gray-400">일반 업소</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-300">
                    <tr className="border-b border-primary-light">
                      <td className="py-4 px-4 font-semibold">운영 경력</td>
                      <td className="py-4 px-4 text-accent-light">10년 안정적 운영</td>
                      <td className="py-4 px-4">1~3년 (잦은 변경)</td>
                    </tr>
                    <tr className="border-b border-primary-light">
                      <td className="py-4 px-4 font-semibold">매니저 교육</td>
                      <td className="py-4 px-4 text-accent-light">체계적 교육 시스템</td>
                      <td className="py-4 px-4">교육 없음 또는 부실</td>
                    </tr>
                    <tr className="border-b border-primary-light">
                      <td className="py-4 px-4 font-semibold">인테리어</td>
                      <td className="py-4 px-4 text-accent-light">프리미엄 고급 인테리어</td>
                      <td className="py-4 px-4">일반 수준</td>
                    </tr>
                    <tr className="border-b border-primary-light">
                      <td className="py-4 px-4 font-semibold">재방문율</td>
                      <td className="py-4 px-4 text-accent-light">73% (높음)</td>
                      <td className="py-4 px-4">30~40%</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-4 font-semibold">가격 투명성</td>
                      <td className="py-4 px-4 text-accent-light">사전 정확한 안내</td>
                      <td className="py-4 px-4">불명확한 경우 많음</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-16">
              <h3 className="text-3xl font-bold text-center mb-8 text-accent-gold">프리미엄 인테리어 갤러리</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="card-gradient group cursor-pointer">
                  <div className="overflow-hidden rounded-xl mb-4">
                    <img
                      src="/images/sunreung-joayo-interior-luxury-01.webp"
                      alt="선릉 쩜오 고급스러운 실내 인테리어"
                      width="800"
                      height="600"
                      loading="lazy"
                      draggable="false"
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h4 className="text-xl font-bold text-accent-light mb-2">고급 실내 인테리어</h4>
                  <p className="text-gray-300 text-sm">세련된 조명과 프리미엄 마감재로 꾸며진 메인 라운지 공간</p>
                </div>

                <div className="card-gradient group cursor-pointer">
                  <div className="overflow-hidden rounded-xl mb-4">
                    <img
                      src="/images/sunreung-joayo-private-room-01.webp"
                      alt="선릉 좋아요 프라이빗 룸 분위기"
                      width="800"
                      height="600"
                      loading="lazy"
                      draggable="false"
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <h4 className="text-xl font-bold text-accent-light mb-2">프라이빗 룸</h4>
                  <p className="text-gray-300 text-sm">독립된 공간에서 편안하게 즐기실 수 있는 프라이빗 룸</p>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* 후기 섹션 */}
        <Section id="review" className="bg-gradient-to-b from-background-light to-background-dark relative overflow-hidden">
          <div className="absolute right-0 bottom-1/4 w-1/3 h-80 opacity-10 pointer-events-none hidden lg:block">
            <img
              src="/images/sunreung-joayo-private-room-01.webp"
              alt="선릉 좋아요 프라이빗 룸 분위기"
              width="800"
              height="600"
              loading="lazy"
              draggable="false"
              className="w-full h-full object-cover rounded-l-3xl"
            />
          </div>
          <div className="container mx-auto max-w-6xl relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-accent-gold">선릉 좋아요 실제 이용 후기</h2>
            <div className="section-divider" />
            <p className="text-center text-lg text-gray-300 mb-16 max-w-3xl mx-auto">
              지난달 127건의 긍정 후기를 받았습니다. 실제 방문하신 분들의 솔직한 평가를 확인해보세요.
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="card-gradient text-center">
                <div className="text-5xl font-bold text-accent-gold mb-2">73%</div>
                <p className="text-xl text-gray-300">재방문율</p>
                <p className="text-sm text-gray-400 mt-2">2024년 기준</p>
              </div>
              <div className="card-gradient text-center">
                <div className="text-5xl font-bold text-accent-gold mb-2">4.7</div>
                <p className="text-xl text-gray-300">고객 만족도</p>
                <p className="text-sm text-gray-400 mt-2">5점 만점</p>
              </div>
              <div className="card-gradient text-center">
                <div className="text-5xl font-bold text-accent-gold mb-2">127</div>
                <p className="text-xl text-gray-300">긍정 후기</p>
                <p className="text-sm text-gray-400 mt-2">지난달 기준</p>
              </div>
            </div>

            <div className="space-y-6 mb-12">
              <div className="card-gradient">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center text-primary-dark font-bold text-xl">김</div>
                  <div>
                    <p className="font-bold text-accent-light">김** 님 (30대 남성)</p>
                    <p className="text-sm text-gray-400">방문일: 2024년 1월 | 평일 방문</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">처음 방문인데 너무 만족스러웠습니다. 전화로 예약할 때부터 친절하게 안내해주셔서 좋았고, 도착하니 깔끔한 인테리어에 놀랐습니다. 선릉 쩜오 시스템이 처음이라 걱정했는데, 매니저분이 편안하게 대해주셔서 즐거운 시간 보냈습니다. 가격도 사전에 정확히 안내받은 그대로였고, 추가 강요 같은 것도 전혀 없었습니다. 다음에 친구들이랑 다시 올 예정입니다.</p>
                <div className="flex gap-2">
                  <span className="text-xs bg-primary-light px-3 py-1 rounded-full text-accent-light">친절한 서비스</span>
                  <span className="text-xs bg-primary-light px-3 py-1 rounded-full text-accent-light">깔끔한 시설</span>
                  <span className="text-xs bg-primary-light px-3 py-1 rounded-full text-accent-light">가격 투명</span>
                </div>
              </div>

              <div className="card-gradient">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center text-primary-dark font-bold text-xl">박</div>
                  <div>
                    <p className="font-bold text-accent-light">박** 님 (40대 남성)</p>
                    <p className="text-sm text-gray-400">방문일: 2024년 1월 | 주말 방문</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">회사 접대로 방문했는데 대성공이었습니다. 선릉 좋아요는 지인 추천으로 알게 됐는데, 역시 입소문대로 수준이 높았습니다. VIP 룸으로 배정받았는데 인테리어가 고급스럽고, 매니저분들 수준도 높았습니다. 실무자분이 상황 파악 빠르게 해서 분위기 조율 잘 해주셨고, 접대 마무리까지 완벽했습니다. 앞으로 접대는 여기로만 올 것 같습니다.</p>
                <div className="flex gap-2">
                  <span className="text-xs bg-primary-light px-3 py-1 rounded-full text-accent-light">접대 추천</span>
                  <span className="text-xs bg-primary-light px-3 py-1 rounded-full text-accent-light">VIP 룸 만족</span>
                  <span className="text-xs bg-primary-light px-3 py-1 rounded-full text-accent-light">분위기 좋음</span>
                </div>
              </div>

              <div className="card-gradient">
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center text-primary-dark font-bold text-xl">이</div>
                  <div>
                    <p className="font-bold text-accent-light">이** 님 (30대 남성)</p>
                    <p className="text-sm text-gray-400">방문일: 2024년 1월 | 평일 방문</p>
                  </div>
                </div>
                <p className="text-gray-300 mb-4">선릉역에서 가까워서 선택했는데 정말 잘 선택한 것 같습니다. 지하철 타고 와서 도보 3분이면 도착하니 너무 편했습니다. 선릉 쩜오가 처음이라 긴장했는데, 초이스 시스템도 부담 없고 매니저분이 대화를 잘 이끌어주셔서 편안했습니다. 가격은 예상보다 조금 나왔지만, 서비스 수준을 생각하면 충분히 만족스러웠습니다. 재방문 의사 100%입니다.</p>
                <div className="flex gap-2">
                  <span className="text-xs bg-primary-light px-3 py-1 rounded-full text-accent-light">접근성 좋음</span>
                  <span className="text-xs bg-primary-light px-3 py-1 rounded-full text-accent-light">초보자 추천</span>
                  <span className="text-xs bg-primary-light px-3 py-1 rounded-full text-accent-light">재방문 예정</span>
                </div>
              </div>
            </div>

            <div className="bg-primary-dark bg-opacity-30 border-l-4 border-accent-gold p-6 rounded-lg">
              <h4 className="text-xl font-bold mb-3 text-accent-gold">💬 실무자 코멘트</h4>
              <p className="text-gray-300 mb-3">8년간 현장에서 근무하며 수천 명의 고객을 응대한 경험상, 재방문율이 높은 이유는 단순합니다.</p>
              <p className="text-gray-300">첫째, 가격을 투명하게 안내합니다. 둘째, 매니저 교육에 집중합니다. 셋째, 고객 한 분 한 분을 소중히 대합니다. 이 세 가지 원칙을 10년간 지켜왔고, 앞으로도 지킬 것입니다. <a href="#price" className="text-accent-gold hover:underline">가격 정보</a>와 <a href="#system" className="text-accent-gold hover:underline">이용 시스템</a>을 미리 확인하시고 방문하시면 더욱 만족스러운 경험이 될 것입니다.</p>
            </div>
          </div>
        </Section>

        {/* FAQ 섹션 */}
        <Section id="faq" className="bg-gradient-to-b from-background-dark to-background">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-accent-gold">자주 묻는 질문</h2>
            <div className="section-divider" />
            <p className="text-center text-lg text-gray-300 mb-16">
              선릉 좋아요에 대해 궁금하신 점을 모았습니다
            </p>

            <div className="space-y-4">
              <details className="card-gradient group">
                <summary className="cursor-pointer list-none flex justify-between items-center">
                  <span className="text-xl font-semibold text-accent-light">선릉 좋아요 예약은 어떻게 하나요?</span>
                  <span className="text-accent-gold text-2xl group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-4 pt-4 border-t border-primary-light text-gray-300">
                  <p>전화 <a href="tel:01023033778" className="text-accent-gold hover:underline font-semibold">010-2303-3778</a>로 연락주시면 실시간 예약 가능합니다. 당일 예약도 가능하며, 원하시는 시간대와 인원을 말씀해주시면 최적의 룸을 배정해드립니다. 평일은 당일 예약도 여유롭지만, 금요일과 토요일은 최소 하루 전 예약을 권장합니다.</p>
                </div>
              </details>

              <details className="card-gradient group">
                <summary className="cursor-pointer list-none flex justify-between items-center">
                  <span className="text-xl font-semibold text-accent-light">선릉 쩜오 시스템은 어떻게 되나요?</span>
                  <span className="text-accent-gold text-2xl group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-4 pt-4 border-t border-primary-light text-gray-300">
                  <p>입실 후 매니저 초이스 시스템으로 진행됩니다. 3~5명의 매니저가 인사를 드리고, 마음에 드시는 분을 선택하시면 됩니다. 현장 8년 경력 매니저가 상황에 맞게 안내해드리며, 재초이스도 가능합니다. 자세한 내용은 <a href="#system" className="text-accent-gold hover:underline">시스템 설명</a>을 참고하세요.</p>
                </div>
              </details>

              <details className="card-gradient group">
                <summary className="cursor-pointer list-none flex justify-between items-center">
                  <span className="text-xl font-semibold text-accent-light">선릉 좋아요 가격대는 어느 정도인가요?</span>
                  <span className="text-accent-gold text-2xl group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-4 pt-4 border-t border-primary-light text-gray-300">
                  <p>기본 2시간 기준 1인당 15~25만원대이며, 주대와 팁이 별도입니다. 2인 기준 총 예산은 60~100만원 정도입니다. 인원과 요일에 따라 차이가 있으므로 전화 문의 시 정확한 견적을 안내해드립니다. <a href="#price" className="text-accent-gold hover:underline">상세 가격표</a>에서 예산별 플랜을 확인하세요.</p>
                </div>
              </details>

              <details className="card-gradient group">
                <summary className="cursor-pointer list-none flex justify-between items-center">
                  <span className="text-xl font-semibold text-accent-light">처음 방문인데 어떻게 준비하면 좋을까요?</span>
                  <span className="text-accent-gold text-2xl group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-4 pt-4 border-t border-primary-light text-gray-300">
                  <p>예약 시 인원, 예산, 방문 목적을 말씀해주시면 맞춤 안내해드립니다. 복장은 캐주얼도 무방하며, 신분증은 필수입니다. 실무 경험상 사전 예약이 대기 시간을 줄여드리며, 평일 방문을 추천드립니다. 처음이시라면 "초보자인데 편안한 분위기 원해요"라고 말씀하시면 적합한 매니저를 배정해드립니다.</p>
                </div>
              </details>

              <details className="card-gradient group">
                <summary className="cursor-pointer list-none flex justify-between items-center">
                  <span className="text-xl font-semibold text-accent-light">선릉 쩜오 위치와 접근성은 어떤가요?</span>
                  <span className="text-accent-gold text-2xl group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-4 pt-4 border-t border-primary-light text-gray-300">
                  <p>선릉역 10번 출구에서 도보 3분 거리로 접근성이 매우 좋습니다. 지하철 이용 시 분당선, 2호선 모두 가능하며, 자차 방문 시 인근 유료 주차장 이용 가능합니다. 택시 이용 시 "선릉역 10번 출구"로 안내하시면 됩니다.</p>
                </div>
              </details>

              <details className="card-gradient group">
                <summary className="cursor-pointer list-none flex justify-between items-center">
                  <span className="text-xl font-semibold text-accent-light">선릉 좋아요만의 차별점은 무엇인가요?</span>
                  <span className="text-accent-gold text-2xl group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-4 pt-4 border-t border-primary-light text-gray-300">
                  <p>10년 운영 경력의 안정적인 시스템과 프리미엄 인테리어가 강점입니다. 실무자 관점에서 매니저 교육에 집중하여 재방문율 73%를 유지하고 있습니다. 가격 투명성과 고객 만족도 4.7/5.0이 이를 증명합니다. <a href="#review" className="text-accent-gold hover:underline">실제 후기</a>에서 더 많은 평가를 확인하세요.</p>
                </div>
              </details>

              <details className="card-gradient group">
                <summary className="cursor-pointer list-none flex justify-between items-center">
                  <span className="text-xl font-semibold text-accent-light">주말 예약도 가능한가요?</span>
                  <span className="text-accent-gold text-2xl group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-4 pt-4 border-t border-primary-light text-gray-300">
                  <p>주말도 정상 영업하며, 금요일과 토요일은 예약이 빠르게 마감되므로 최소 하루 전 예약을 권장합니다. 당일 예약은 오후 6시 이전 문의 시 가능성이 높습니다. 주말은 평일 대비 10~20% 할증이 적용됩니다.</p>
                </div>
              </details>

              <details className="card-gradient group">
                <summary className="cursor-pointer list-none flex justify-between items-center">
                  <span className="text-xl font-semibold text-accent-light">선릉 좋아요 영업 시간은 어떻게 되나요?</span>
                  <span className="text-accent-gold text-2xl group-open:rotate-180 transition-transform">▼</span>
                </summary>
                <div className="mt-4 pt-4 border-t border-primary-light text-gray-300">
                  <p>오후 7시부터 새벽 4시까지 영업합니다. 마지막 입실은 새벽 2시까지 가능하며, 연장은 현장 상황에 따라 조율 가능합니다. 명절 연휴 기간은 별도 공지하며, 평상시는 연중무휴로 운영합니다.</p>
                </div>
              </details>
            </div>
          </div>
        </Section>

        {/* CTA 섹션 */}
        <Section id="contact" className="bg-gradient-to-b from-background to-primary-dark">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-accent-gold glow-text">지금 바로 선릉 좋아요 예약하세요</h2>
            <p className="text-xl text-gray-300 mb-8">8년 경력 실무자가 최적의 플랜을 안내해드립니다</p>
            <div className="card-gradient inline-block">
              <p className="text-2xl font-bold mb-4 text-accent-light">📞 예약 문의</p>
              <a href="tel:01023033778" className="text-5xl font-bold text-accent-gold hover:text-accent-light transition-colors block mb-6">
                010-2303-3778
              </a>
              <button onClick={handleCall} className="btn-gold text-primary-dark mb-4">
                전화 걸기
              </button>
              <p className="text-sm text-gray-400">오후 7시 ~ 새벽 4시 | 연중무휴</p>
            </div>

            <div className="mt-16 grid md:grid-cols-3 gap-6">
              <div className="bg-primary-dark bg-opacity-50 p-6 rounded-xl">
                <p className="text-3xl mb-2">📍</p>
                <p className="font-bold text-accent-light mb-2">위치</p>
                <p className="text-sm text-gray-300">선릉역 10번 출구<br />도보 3분</p>
              </div>
              <div className="bg-primary-dark bg-opacity-50 p-6 rounded-xl">
                <p className="text-3xl mb-2">💰</p>
                <p className="font-bold text-accent-light mb-2">예산</p>
                <p className="text-sm text-gray-300">2인 기준<br />60~100만원</p>
              </div>
              <div className="bg-primary-dark bg-opacity-50 p-6 rounded-xl">
                <p className="text-3xl mb-2">⏰</p>
                <p className="font-bold text-accent-light mb-2">영업시간</p>
                <p className="text-sm text-gray-300">오후 7시 ~ 새벽 4시<br />연중무휴</p>
              </div>
            </div>

            <div className="mt-12 text-sm text-gray-400">
              <p>선릉 좋아요는 10년 운영 경력의 프리미엄 선릉 쩜오 전문점입니다</p>
              <p className="mt-2">재방문율 73% | 고객 만족도 4.7/5.0 | 지난달 긍정 후기 127건</p>
            </div>
          </div>
        </Section>

        {/* 모바일 하단 고정 버튼 */}
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-accent-dark via-accent-gold to-accent-dark p-4 shadow-2xl" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
          <button
            onClick={handleCall}
            className="w-full bg-primary-dark text-accent-gold font-bold text-lg py-4 rounded-lg shadow-lg hover:bg-primary transition-all"
          >
            📞 예약 상담 (010-2303-3778)
          </button>
        </div>

        {/* 우측 하단 플로팅 버튼 (데스크톱) */}
        <div className="hidden md:block fixed bottom-8 right-8 z-50">
          <button
            onClick={handleCall}
            className="btn-gold text-primary-dark shadow-2xl animate-float"
          >
            📞 예약 문의
          </button>
        </div>

        {/* Footer */}
        <footer className="bg-background-dark py-12 border-t border-primary-light">
          <div className="container mx-auto max-w-6xl px-4">
            <div className="text-center text-gray-400 text-sm space-y-2">
              <p className="text-accent-gold text-xl font-bold mb-4">선릉 좋아요</p>
              <p>프리미엄 선릉 쩜오 전문 | 10년 운영 경력</p>
              <p>전화: <a href="tel:01023033778" className="text-accent-gold hover:underline">010-2303-3778</a></p>
              <p>위치: 선릉역 10번 출구 도보 3분</p>
              <p>영업시간: 오후 7시 ~ 새벽 4시 (연중무휴)</p>
              <div className="mt-8 pt-8 border-t border-primary-light">
                <p className="text-xs">본 웹사이트는 정보 제공 목적으로 제작되었습니다.</p>
                <p className="text-xs mt-1">© 2024 선릉 좋아요. All rights reserved.</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}

export default App
