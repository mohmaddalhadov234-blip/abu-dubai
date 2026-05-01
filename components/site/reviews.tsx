"use client"

import { useState, type FormEvent } from "react"
import { Star, CheckCircle2 } from "lucide-react"

type Review = {
  id: string
  name: string
  rating: number
  text: string
  date: string
}

const initialReviews: Review[] = [
  {
    id: "1",
    name: "Аминат",
    rating: 5,
    text: "Лучшие пончики в Шали! Атмосфера уютная, кофе очень вкусный. Обязательно вернёмся.",
    date: "2 дня назад",
  },
  {
    id: "2",
    name: "Магомед",
    rating: 5,
    text: "Завтракаем тут почти каждое утро. Сырники просто огонь, сэндвичи свежие. Ребята молодцы!",
    date: "неделю назад",
  },
  {
    id: "3",
    name: "Хеда",
    rating: 5,
    text: "Очень красивый интерьер, приятный персонал. Раф Дубай — мой фаворит. Спасибо!",
    date: "2 недели назад",
  },
]

function formatDateShort(d: Date) {
  return d.toLocaleDateString("ru-RU", { day: "numeric", month: "long" })
}

export function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [name, setName] = useState("")
  const [text, setText] = useState("")
  const [rating, setRating] = useState(5)
  const [hover, setHover] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    const trimmedName = name.trim()
    const trimmedText = text.trim()

    if (trimmedName.length < 2) {
      setError("Пожалуйста, введите имя (минимум 2 символа)")
      return
    }
    if (trimmedText.length < 5) {
      setError("Пожалуйста, напишите отзыв (минимум 5 символов)")
      return
    }

    const newReview: Review = {
      id: Date.now().toString(),
      name: trimmedName,
      rating,
      text: trimmedText,
      date: formatDateShort(new Date()),
    }

    setReviews([newReview, ...reviews])
    setName("")
    setText("")
    setRating(5)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3500)
  }

  return (
    <section id="reviews" className="relative py-16 sm:py-24 bg-[#1a0f08] scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-14">
          <p className="text-sm sm:text-base text-[#d4a017] font-semibold tracking-widest uppercase mb-3">
            Отзывы
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-balance">
            <span className="gold-gradient-text">Что говорят гости</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Reviews list */}
          <div className="space-y-4">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="rounded-2xl border border-[#d4a017]/20 bg-[#241509] p-5 sm:p-6"
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="h-10 w-10 shrink-0 rounded-full bg-[#d4a017] flex items-center justify-center font-serif font-bold text-[#1a0f08]"
                      aria-hidden="true"
                    >
                      {review.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-[#f5e6d3] truncate">{review.name}</p>
                      <p className="text-xs text-[#b8a78c]">{review.date}</p>
                    </div>
                  </div>
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`Оценка ${review.rating} из 5`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating
                            ? "fill-[#d4a017] text-[#d4a017]"
                            : "text-[#b8a78c]/30"
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-[#f5e6d3]/90 leading-relaxed text-sm sm:text-base">
                  {review.text}
                </p>
              </article>
            ))}
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-[#d4a017]/30 bg-[#241509] p-6 sm:p-8 lg:sticky lg:top-24 h-fit">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#f5e6d3] mb-2">
              Оставить отзыв
            </h3>
            <p className="text-sm text-[#b8a78c] mb-6">
              Поделитесь впечатлениями о посещении кафе
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <div>
                <label htmlFor="review-name" className="block text-sm font-semibold text-[#f5e6d3] mb-2">
                  Ваше имя
                </label>
                <input
                  id="review-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Например, Магомед"
                  maxLength={50}
                  className="w-full rounded-xl bg-[#1a0f08] border border-[#d4a017]/30 px-4 py-3 text-[#f5e6d3] placeholder:text-[#b8a78c]/60 outline-none transition focus:border-[#d4a017] focus:ring-2 focus:ring-[#d4a017]/30"
                />
              </div>

              <div>
                <p className="block text-sm font-semibold text-[#f5e6d3] mb-2">
                  Оценка
                </p>
                <div className="flex items-center gap-1" role="radiogroup" aria-label="Оценка">
                  {[1, 2, 3, 4, 5].map((value) => {
                    const filled = (hover || rating) >= value
                    return (
                      <button
                        key={value}
                        type="button"
                        role="radio"
                        aria-checked={rating === value}
                        aria-label={`${value} из 5`}
                        onMouseEnter={() => setHover(value)}
                        onMouseLeave={() => setHover(0)}
                        onClick={() => setRating(value)}
                        className="p-1 transition-transform hover:scale-110 active:scale-95"
                      >
                        <Star
                          className={`h-7 w-7 sm:h-8 sm:w-8 transition-colors ${
                            filled
                              ? "fill-[#d4a017] text-[#d4a017]"
                              : "text-[#b8a78c]/40"
                          }`}
                        />
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="review-text" className="block text-sm font-semibold text-[#f5e6d3] mb-2">
                  Ваш отзыв
                </label>
                <textarea
                  id="review-text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Расскажите о своём опыте..."
                  rows={4}
                  maxLength={500}
                  className="w-full rounded-xl bg-[#1a0f08] border border-[#d4a017]/30 px-4 py-3 text-[#f5e6d3] placeholder:text-[#b8a78c]/60 outline-none transition focus:border-[#d4a017] focus:ring-2 focus:ring-[#d4a017]/30 resize-none"
                />
              </div>

              {error && (
                <p className="text-sm text-red-400" role="alert">
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  className="flex items-center gap-2 rounded-xl bg-green-500/10 border border-green-500/40 px-4 py-3 text-green-400 text-sm"
                  role="status"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Спасибо! Ваш отзыв опубликован.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-full bg-[#d4a017] px-6 py-3.5 font-bold text-[#1a0f08] shadow-lg shadow-[#d4a017]/20 transition-all hover:bg-[#e0ad28] hover:shadow-xl active:scale-95"
              >
                Отправить отзыв
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
