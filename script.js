;(function () {
  'use strict'

  const menuItems = [
    {
      id: 1,
      title: 'Classic Smash Burger',
      desc: 'Angus beef, cheddar, lettuce, tomato, secret sauce.',
      price: 9.99,
      category: 'burgers',
      badge: 'Best Seller',
    },
    {
      id: 2,
      title: 'Bacon BBQ Burger',
      desc: 'Smoked bacon, caramelized onions, smoky BBQ sauce.',
      price: 12.49,
      category: 'burgers',
      badge: 'Popular',
    },
    {
      id: 3,
      title: 'Mushroom Swiss Burger',
      desc: 'Sauteed mushrooms, Swiss cheese, garlic aioli.',
      price: 11.99,
      category: 'burgers',
      badge: null,
    },
    {
      id: 4,
      title: 'Spicy Jalapeno Burger',
      desc: 'Jalapenos, pepper jack, sriracha mayo, onion rings.',
      price: 12.99,
      category: 'burgers',
      badge: 'Spicy',
    },
    {
      id: 5,
      title: 'Margherita Pizza',
      desc: 'Fresh mozzarella, basil, tomato sauce, olive oil.',
      price: 14.99,
      category: 'pizza',
      badge: null,
    },
    {
      id: 6,
      title: 'Pepperoni Supreme',
      desc: 'Double pepperoni, mozzarella, herbs.',
      price: 16.99,
      category: 'pizza',
      badge: 'Best Seller',
    },
    {
      id: 7,
      title: 'BBQ Chicken Pizza',
      desc: 'Grilled chicken, red onions, cilantro, BBQ sauce.',
      price: 17.99,
      category: 'pizza',
      badge: null,
    },
    {
      id: 8,
      title: 'Veggie Delight Pizza',
      desc: 'Bell peppers, olives, mushrooms, onions, spinach.',
      price: 14.49,
      category: 'pizza',
      badge: 'Vegetarian',
    },
    {
      id: 9,
      title: 'Crispy Fries',
      desc: 'Golden fries seasoned with sea salt & herbs.',
      price: 4.99,
      category: 'sides',
      badge: null,
    },
    {
      id: 10,
      title: 'Loaded Nachos',
      desc: 'Tortilla chips, cheese sauce, jalapenos, sour cream.',
      price: 8.99,
      category: 'sides',
      badge: 'Shareable',
    },
    {
      id: 11,
      title: 'Onion Rings',
      desc: 'Thick-cut, beer-battered, served with ranch.',
      price: 5.99,
      category: 'sides',
      badge: null,
    },
    {
      id: 12,
      title: 'Mac & Cheese Bites',
      desc: 'Crispy breaded mac & cheese with marinara dip.',
      price: 6.99,
      category: 'sides',
      badge: 'New',
    },
    {
      id: 13,
      title: 'Classic Milkshake',
      desc: 'Vanilla, chocolate, or strawberry. Topped with cream.',
      price: 5.49,
      category: 'drinks',
      badge: null,
    },
    {
      id: 14,
      title: 'Fresh Lemonade',
      desc: 'Squeezed daily with a hint of mint.',
      price: 3.99,
      category: 'drinks',
      badge: 'Refreshing',
    },
    {
      id: 15,
      title: 'Iced Coffee',
      desc: 'Cold brew with vanilla cream.',
      price: 4.49,
      category: 'drinks',
      badge: null,
    },
    {
      id: 16,
      title: 'Fruit Smoothie',
      desc: 'Mango, strawberry & banana blended with yogurt.',
      price: 5.99,
      category: 'drinks',
      badge: 'Healthy',
    },
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Regular Customer',
      text: 'Best burger in town! The smash burger is absolutely incredible. The staff is always friendly and the service is lightning fast.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Food Blogger',
      text: 'I\'ve tried burgers all over the city, and CraveBite stands out. Fresh ingredients, bold flavors, and reasonable prices. Highly recommend!',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Local Resident',
      text: 'The family pizza deal is amazing value. My kids love the pepperoni, and I can\'t get enough of the BBQ chicken. Our go-to spot!',
      rating: 4,
    },
    {
      name: 'David Park',
      role: 'Office Worker',
      text: 'Perfect lunch spot near my office. The lunch express combo saves me time and the free dessert is a nice bonus. The milkshakes are divine!',
      rating: 5,
    },
  ]

  const galleryImages = [
    '#e85d04',
    '#f48c06',
    '#dc2f02',
    '#9d0208',
    '#e85d04',
    '#f48c06',
    '#dc2f02',
    '#9d0208',
    '#e85d04',
    '#f48c06',
    '#dc2f02',
    '#9d0208',
  ]

  function debounce(fn, delay) {
    let timer
    return function () {
      const ctx = this
      const args = arguments
      clearTimeout(timer)
      timer = setTimeout(() => fn.apply(ctx, args), delay)
    }
  }

  function initLoader() {
    const loader = document.getElementById('loader')
    if (!loader) return
    window.addEventListener('load', function () {
      setTimeout(function () {
        loader.classList.add('hidden')
      }, 400)
    })
    setTimeout(function () {
      if (!loader.classList.contains('hidden')) {
        loader.classList.add('hidden')
      }
    }, 3000)
  }

  function initNavbar() {
    const navbar = document.getElementById('navbar')
    const hamburger = document.getElementById('hamburger')
    const navMenu = document.getElementById('navMenu')
    const navLinks = document.querySelectorAll('.nav-link')

    if (!navbar || !hamburger || !navMenu) return

    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active')
      navMenu.classList.toggle('open')
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : ''
    })

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active')
        navMenu.classList.remove('open')
        document.body.style.overflow = ''
        navLinks.forEach(function (l) { l.classList.remove('active') })
        this.classList.add('active')
      })
    })

    function updateNav() {
      if (window.scrollY > 80) {
        navbar.classList.add('scrolled')
      } else {
        navbar.classList.remove('scrolled')
      }

      const sections = document.querySelectorAll('section[id]')
      const scrollPos = window.scrollY + 120

      sections.forEach(function (section) {
        const top = section.offsetTop
        const bottom = top + section.offsetHeight
        const id = section.getAttribute('id')
        const link = document.querySelector('.nav-link[href="#' + id + '"]')
        if (link) {
          if (scrollPos >= top && scrollPos < bottom) {
            navLinks.forEach(function (l) { l.classList.remove('active') })
            link.classList.add('active')
          }
        }
      })
    }

    window.addEventListener('scroll', debounce(updateNav, 50))
    updateNav()
  }

  function initCounter() {
    const statNumbers = document.querySelectorAll('.stat-number')
    let counted = false

    function countUp() {
      if (counted) return
      const hero = document.querySelector('.hero')
      if (!hero) return
      const rect = hero.getBoundingClientRect()
      if (rect.bottom < 0) {
        counted = true
        statNumbers.forEach(function (el) {
          const target = parseInt(el.getAttribute('data-count'))
          const isFloat = el.getAttribute('data-count') === '4.9'
          let current = 0
          const increment = isFloat ? target / 30 : Math.ceil(target / 30)
          const timer = setInterval(function () {
            if (isFloat) {
              current = Math.min(current + 0.1, target)
              el.textContent = current.toFixed(1)
            } else {
              current = Math.min(current + increment, target)
              el.textContent = Math.floor(current)
            }
            if (current >= target) {
              el.textContent = isFloat ? target.toFixed(1) : target
              clearInterval(timer)
            }
          }, 40)
        })
      }
    }

    window.addEventListener('scroll', debounce(countUp, 100))
    countUp()
  }

  function initMenu() {
    const menuGrid = document.getElementById('menuGrid')
    const tabs = document.querySelectorAll('.menu-tab')
    if (!menuGrid) return

    function renderMenu(category) {
      const items = category === 'all' ? menuItems : menuItems.filter(function (i) { return i.category === category })
      menuGrid.innerHTML = ''
      items.forEach(function (item, index) {
        const el = document.createElement('div')
        el.className = 'menu-item'
        el.style.animationDelay = (index * 0.07) + 's'
        el.innerHTML =
          '<div class="menu-item-img" style="background:linear-gradient(135deg,var(--dark-alt),var(--dark)),url(\'data:image/svg+xml,<svg xmlns=\\"http://www.w3.org/2000/svg\\" viewBox=\\"0 0 60 60\\"><circle cx=\\"30\\" cy=\\"30\\" r=\\"20\\" fill=\\"rgba(255,255,255,0.03)\\"/><circle cx=\\"15\\" cy=\\"15\\" r=\\"8\\" fill=\\"rgba(255,255,255,0.04)\\"/><circle cx=\\"45\\" cy=\\"45\\" r=\\"12\\" fill=\\"rgba(255,255,255,0.02)\\"/></svg>\')">' +
          (item.badge ? '<span class="menu-item-badge">' + item.badge + '</span>' : '') +
          '</div>' +
          '<div class="menu-item-body">' +
          '<div class="menu-item-category">' + item.category + '</div>' +
          '<h3 class="menu-item-title">' + item.title + '</h3>' +
          '<p class="menu-item-desc">' + item.desc + '</p>' +
          '<div class="menu-item-footer">' +
          '<span class="menu-item-price">$' + item.price.toFixed(2) + '</span>' +
          '<button class="menu-item-btn" aria-label="Add to order">+</button>' +
          '</div>' +
          '</div>'
        menuGrid.appendChild(el)
      })
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('active') })
        this.classList.add('active')
        renderMenu(this.getAttribute('data-category'))
      })
    })

    renderMenu('all')
  }

  function initTestimonials() {
    const track = document.getElementById('testimonialTrack')
    const dotsContainer = document.getElementById('testimonialDots')
    const prevBtn = document.querySelector('.testimonial-prev')
    const nextBtn = document.querySelector('.testimonial-next')
    if (!track || !dotsContainer) return

    let current = 0

    testimonials.forEach(function (t, index) {
      const card = document.createElement('div')
      card.className = 'testimonial-card'
      card.innerHTML =
        '<div class="testimonial-stars">' +
        Array.from({ length: 5 }, function (_, i) {
          return '<svg viewBox="0 0 24 24" ' + (i < t.rating ? 'fill="currentColor"' : '') + '><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'
        }).join('') +
        '</div>' +
        '<p class="testimonial-text">"' + t.text + '"</p>' +
        '<div class="testimonial-author">' +
        '<div class="testimonial-avatar">' + t.name.charAt(0) + '</div>' +
        '<div class="testimonial-name">' +
        '<div>' + t.name + '</div>' +
        '<div class="testimonial-role">' + t.role + '</div>' +
        '</div>' +
        '</div>'
      track.appendChild(card)

      const dot = document.createElement('button')
      dot.className = 'testimonial-dot' + (index === 0 ? ' active' : '')
      dot.setAttribute('aria-label', 'Go to testimonial ' + (index + 1))
      dot.addEventListener('click', function () { goTo(index) })
      dotsContainer.appendChild(dot)
    })

    function goTo(index) {
      current = index
      track.style.transform = 'translateX(-' + (current * 100) + '%)'
      document.querySelectorAll('.testimonial-dot').forEach(function (d, i) {
        d.classList.toggle('active', i === current)
      })
    }

    if (prevBtn) prevBtn.addEventListener('click', function () {
      goTo(current === 0 ? testimonials.length - 1 : current - 1)
    })
    if (nextBtn) nextBtn.addEventListener('click', function () {
      goTo(current === testimonials.length - 1 ? 0 : current + 1)
    })

    setInterval(function () {
      goTo((current + 1) % testimonials.length)
    }, 5000)
  }

  function initGallery() {
    const grid = document.getElementById('galleryGrid')
    if (!grid) return

    galleryImages.forEach(function (color, index) {
      const item = document.createElement('div')
      item.className = 'gallery-item'
      item.innerHTML =
        '<div class="gallery-item-bg" style="background:linear-gradient(135deg,' + color + ',' + (index % 2 === 0 ? '#1a1a2e' : '#16213e') + ')"></div>' +
        '<div class="gallery-item-overlay"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg></div>'
      grid.appendChild(item)
    })
  }

  function initContactForm() {
    const form = document.getElementById('contactForm')
    if (!form) return

    form.addEventListener('submit', function (e) {
      e.preventDefault()
      form.classList.add('sending')

      setTimeout(function () {
        form.classList.remove('sending')
        form.reset()
        const success = document.getElementById('formSuccess')
        if (success) {
          success.classList.add('show')
          setTimeout(function () {
            success.classList.remove('show')
          }, 4000)
        }
      }, 1500)
    })
  }

  function initNewsletter() {
    const form = document.getElementById('newsletterForm')
    if (!form) return

    form.addEventListener('submit', function (e) {
      e.preventDefault()
      const input = form.querySelector('input')
      if (input) input.value = ''
      const btn = form.querySelector('.btn')
      if (btn) {
        const orig = btn.textContent
        btn.textContent = 'Subscribed!'
        setTimeout(function () { btn.textContent = orig }, 2000)
      }
    })
  }

  function initAnimations() {
    const els = document.querySelectorAll('[data-aos]')
    if (!els.length) return

    function checkVisibility() {
      els.forEach(function (el) {
        if (el.classList.contains('aos-animate')) return
        var rect = el.getBoundingClientRect()
        var windowHeight = window.innerHeight
        if (rect.top < windowHeight * 0.9) {
          el.classList.add('aos-animate')
        }
      })
    }

    window.addEventListener('scroll', debounce(checkVisibility, 50))
    checkVisibility()
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLoader()
    initNavbar()
    initCounter()
    initMenu()
    initTestimonials()
    initGallery()
    initContactForm()
    initNewsletter()

    setTimeout(initAnimations, 100)
  })
})()
