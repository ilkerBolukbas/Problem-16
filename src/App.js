import { MinusCircleIcon, PlusCircleIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'

const faqs = [
  {
    question: "İsviçre'nin en iyi yanı nedir?",
    id: 1,
    answer:
      ' Çikolatası, peyniri ve saatleri... Hem tatlı hem düzenli hem de her zaman tam zamanında. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas cupiditate laboriosam fugiat.',
  },
  {
    question: 'Vücudu ve burnu olmayan birine ne denir?',
    id: 2,
    answer:
      'Kimse bilmiyor. Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa, voluptas ipsa quia excepturi, quibusdam natus exercitationem sapiente tempore labore voluptatem.',
  },
]

// Sıkça Sorulan Sorular (FAQ) bölümü oluşturuyoruz.. Kullanıcı sorulara tıklayarak yanıtları genişletebilir veya daraltabilir.
// Görevler:
// 1. isOpen state değişkenini ana bileşene (FAQ) taşıyın ve her bir sorunun durumunu ayrı ayrı kontrol etmek için bir state yapısı kullanın.
// 2. Bu durumu Accordion bileşenine props aracılığıyla aktararak state paylaşımı gerçekleştirin.
// 3. Aynı anda yalnızca bir sorunun açık olmasını sağlayın (soru genişletildiğinde diğerleri otomatik olarak kapansın).
// 4. Kullanıcı soruyu genişlettiğinde veya daralttığında, bu durumu console.log() ile görüntüleyin (örn. "Soru 1 genişletildi.").

// Bonus:
// - Kullanıcı soruların hepsini tek bir tıklama ile açıp kapatabileceği "Tümünü Aç/Kapat" butonu ekleyin.
// - Sorulara hızlıca erişim sağlamak için  arama çubuğu ekleyin. Arama sonuçlarına göre sadece ilgili soruları listeleyin.
// - Genişletme ve daraltma animasyonları ekleyin (Tailwind'in transition class'larını kullanarak yumuşak geçişler oluşturun).

// Tailwind ile ilgili istekler:
// 1. Aktif olan (açık olan) sorunun başlığına farklı stil uygulayın (kalın yazı, farklı arka plan rengi veya metin rengi).
// 2. Genişletilmiş yanıt metni için daha dikkat çekici arka plan rengi veya çerçeve ekleyin.
// 3. "Sıkça Sorulan Sorular" başlığına, mobil cihazlar ve geniş ekranlarda farklı yazı boyutları ve hizalama düzenleri uygulayın.
// 4. Soruların üzerine gelindiğinde (hover durumu), metin rengini veya arka plan rengini değiştirerek görsel geri bildirim sağlayın.
// 5. Mobil cihazlarda daha küçük butonlar ve daha kompakt düzen kullanarak tasarımı optimize edin.

export default function FAQ() {
  const [activeId, setActiveId] = useState(null)
  const [showAll, setShowAll] = useState(false)
  const [search, setSearch] = useState('')

  const toggle = (id) => {
    const newState = activeId === id ? null : id
    setActiveId(newState)
    console.log(`Soru ${id} ${newState ? 'genişletildi' : 'daraltıldı'}.`)
  }

  const filteredFaqs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(search.toLowerCase())
  )

  const toggleAll = () => {
    setShowAll(!showAll)
    console.log(`Tüm sorular ${!showAll ? 'açıldı' : 'kapandı'}.`)
  }

  return (
    <div className='bg-white'>
      <div className='mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8'>
        <div className='mx-auto max-w-4xl'>
          <h2 className='text-center text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6'>
            Sıkça Sorulan Sorular
          </h2>

          <div className='flex flex-col sm:flex-row items-center justify-between gap-4 mb-6'>
            <input
              type='text'
              placeholder='Soru ara...'
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className='w-full sm:w-1/2 px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
            <button
              onClick={toggleAll}
              className='text-sm px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition'
            >
              Tümünü {showAll ? 'Kapat' : 'Aç'}
            </button>
          </div>

          <dl className='space-y-6 divide-y divide-gray-300'>
            {filteredFaqs.map((faq) => (
              <Accordion
                key={faq.id}
                faq={faq}
                isOpen={showAll || activeId === faq.id}
                onToggle={() => toggle(faq.id)}
              />
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}

function Accordion({ faq, isOpen, onToggle }) {
  return (
    <div className='pt-6 transition-all duration-300'>
      <dt>
        <button
          onClick={onToggle}
          className={`flex w-full items-start justify-between text-left px-4 py-3 rounded-md transition 
            ${isOpen ? 'bg-blue-50 font-bold text-blue-700' : 'hover:bg-gray-100 text-gray-900'}`}
        >
          <span className='text-base leading-7'>{faq.question}</span>
          <span className='ml-6 flex h-7 items-center'>
            {isOpen ? (
              <MinusCircleIcon className='h-6 w-6 text-blue-600' />
            ) : (
              <PlusCircleIcon className='h-6 w-6 text-gray-600' />
            )}
          </span>
        </button>
      </dt>
      <dd
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[500px] mt-2' : 'max-h-0'
        }`}
      >
        <div className='px-4 py-3 bg-gray-50 border-l-4 border-blue-500 rounded-md text-gray-700 text-sm'>
          {faq.answer}
        </div>
      </dd>
    </div>
  )
}
