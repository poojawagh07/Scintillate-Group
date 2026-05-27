/* ========================
       1) menu.php
       2) index.php
       3)about.php
       4)footer.php
===========================*/

/* =====================
    1)  menu.php
=======================*/

/* ================= ABOUT ================= */

// const aboutToggle =
// document.querySelector('.about-toggle')

// const aboutMenu =
// document.querySelector('.dropdown-mega')

// aboutToggle.addEventListener('click', (e) => {

//   e.preventDefault()

//   aboutMenu.classList.toggle('show')

//   servicesMenu.classList.remove('show')
// })

/* ================= SERVICES ================= */

const servicesToggle =
document.querySelector('.services-toggle')

const servicesMenu =
document.querySelector('.dropdown-services')

servicesToggle.addEventListener('click', (e) => {

  e.preventDefault()

  servicesMenu.classList.toggle('show')

  aboutMenu.classList.remove('show')
})

/* ================= OUTSIDE CLICK ================= */

document.addEventListener('click', (e) => {

  // if (!aboutMenu.contains(e.target)) {
  //   aboutMenu.classList.remove('show')
  // }

  if (!servicesMenu.contains(e.target)) {
    servicesMenu.classList.remove('show')
  }
})

/* =====================
    2)  index.php
=======================*/

/* ================= SCROLL ANIMATION ================= */
// ;(function () {
//   // Select all .reveal-up elements except those that contain .hero-btn links
//   const revealItems = Array.from(
//     document.querySelectorAll('.reveal-up')
//   ).filter(item => !item.querySelector('.hero-btn'))

//   function revealOnScroll () {
//     const trigger = window.innerHeight * 0.88

//     revealItems.forEach((item, index) => {
//       if (item.getBoundingClientRect().top < trigger) {
//         setTimeout(() => {
//           item.classList.add('active')
//         }, index * 120)
//       } else {
//         item.classList.remove('active')
//       }
//     })
//   }

//   window.addEventListener('scroll', revealOnScroll)
//   window.addEventListener('load', revealOnScroll)
// })()

// ==========faq section=============== //
window.addEventListener('DOMContentLoaded', () => {
  const revealItems = document.querySelectorAll('.reveal-up')

  revealItems.forEach((item) => {
    item.style.opacity = '0'
    item.style.transform = 'translateY(80px)'
    item.style.transition = 'all 0.9s ease'
  })

  function isVisible (element) {
    return element.offsetParent !== null
  }

  function revealOnScroll () {
    const triggerBottom = window.innerHeight * 0.9

    revealItems.forEach((item, index) => {
      /* Skip hidden elements (display: none) */
      if (!isVisible(item)) return

      const boxTop = item.getBoundingClientRect().top

      if (boxTop < triggerBottom) {
        setTimeout(() => {
          item.style.opacity = '1'
          item.style.transform = 'translateY(0)'
        }, index * 100)
      }
    })
  }

  /* Run once on page load */
  revealOnScroll()

  /* Run on scroll */
  window.addEventListener('scroll', revealOnScroll)

  /* Run again whenever a dropdown is clicked */
  document.querySelectorAll('.services-toggle, .dropdown-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTimeout(revealOnScroll, 100)
    })
  })
})

// ==========faq section===========//

document.addEventListener('DOMContentLoaded', function () {
  const faqItems =
  document.querySelectorAll('.faq-item')

  /* FIRST FAQ OPEN */

  faqItems.forEach((item, index) => {

    const answer =
    item.querySelector('.faq-answer')

    if (index === 0) {
      item.classList.add('active')

      answer.style.maxHeight =
        answer.scrollHeight + 'px'
    }else {
      item.classList.remove('active')

      answer.style.maxHeight = '0px'
    }
  })

  /* CLICK */

  faqItems.forEach((item) => {

    const btn =
    item.querySelector('.faq-btn')

    const answer =
    item.querySelector('.faq-answer')

    btn.addEventListener('click', function () {

      /* CLOSE */

      if (item.classList.contains('active')) {
        item.classList.remove('active')

        answer.style.maxHeight = '0px'
      }

      /* OPEN */

      else {
        item.classList.add('active')

        answer.style.maxHeight =
          answer.scrollHeight + 'px'
      }
    })
  })
})
// // ============1st section============== //

// ;(function () {
//   const aboutTag =
//   document.querySelector('.about-tag')

//   const aboutHeading =
//   document.querySelector('.about-heading')

//   const imageCards =
//   document.querySelectorAll('.image-card')

//   const infoCards =
//   document.querySelectorAll('.info-card')

//   const statCards =
//   document.querySelectorAll('.stat-card')

//   /* ================= INITIAL CSS ================= */

//   if (aboutTag) {
//     aboutTag.style.opacity = '0'
//     aboutTag.style.transform = 'translateY(60px)'
//     aboutTag.style.transition = '1s ease'
//   }

//   if (aboutHeading) {
//     aboutHeading.style.opacity = '0'
//     aboutHeading.style.transform = 'translateY(70px)'
//     aboutHeading.style.transition = '1s ease'
//   }

//   imageCards.forEach(card => {

//     card.style.opacity = '0'
//     card.style.transform = 'translateY(90px)'
//     card.style.transition = '1s ease'
//   })

//   infoCards.forEach(card => {

//     card.style.opacity = '0'
//     card.style.transform = 'translateY(90px)'
//     card.style.transition = '1s ease'
//   })

//   statCards.forEach(card => {

//     card.style.opacity = '0'
//     card.style.transform = 'translateY(90px)'
//     card.style.transition = '1s ease'
//   })

//   /* ================= REVEAL FUNCTION ================= */

//   function revealAboutSection () {
//     const trigger =
//     window.innerHeight * 0.88

//     /* TAG */

//     if (aboutTag) {
//       if (aboutTag.getBoundingClientRect().top < trigger) {
//         aboutTag.style.opacity = '1'
//         aboutTag.style.transform = 'translateY(0px)'
//       } else {
//         aboutTag.style.opacity = '0'
//         aboutTag.style.transform = 'translateY(60px)'
//       }
//     }

//     /* HEADING */

//     if (aboutHeading) {
//       if (aboutHeading.getBoundingClientRect().top < trigger) {
//         aboutHeading.style.opacity = '1'
//         aboutHeading.style.transform = 'translateY(0px)'
//       } else {
//         aboutHeading.style.opacity = '0'
//         aboutHeading.style.transform = 'translateY(70px)'
//       }
//     }

//     /* IMAGE CARDS */

//     imageCards.forEach((card, index) => {

//       if (card.getBoundingClientRect().top < trigger) {
//         setTimeout(() => {

//           card.style.opacity = '1'
//           card.style.transform = 'translateY(0px)'
//         }, index * 120)
//       } else {
//         card.style.opacity = '0'
//         card.style.transform = 'translateY(90px)'
//       }
//     })

//     /* INFO CARDS */

//     infoCards.forEach((card, index) => {

//       if (card.getBoundingClientRect().top < trigger) {
//         setTimeout(() => {

//           card.style.opacity = '1'
//           card.style.transform = 'translateY(0px)'
//         }, index * 150)
//       } else {
//         card.style.opacity = '0'
//         card.style.transform = 'translateY(90px)'
//       }
//     })

//     /* STATS */

//     statCards.forEach((card, index) => {

//       if (card.getBoundingClientRect().top < trigger) {
//         setTimeout(() => {

//           card.style.opacity = '1'
//           card.style.transform = 'translateY(0px)'
//         }, index * 120)
//       } else {
//         card.style.opacity = '0'
//         card.style.transform = 'translateY(90px)'
//       }
//     })
//   }

//   window.addEventListener(
//     'scroll',
//     revealAboutSection
//   )

//   window.addEventListener(
//     'load',
//     revealAboutSection
//   )
// })()

// // ==========2nd section================//
// ;(function () {
//   const servicesTop =
//   document.querySelector('.services-top')

//   const serviceCards =
//   document.querySelectorAll('.service-card')

//   function revealServices () {
//     const trigger =
//     window.innerHeight * 0.88

//     /* TOP */

//     if (servicesTop) {
//       if (
//         servicesTop.getBoundingClientRect().top
//         < trigger
//       ) {
//         servicesTop.classList.add('show')
//       }else {
//         servicesTop.classList.remove('show')
//       }
//     }

//     /* CARDS */

//     serviceCards.forEach((card, index) => {

//       if (
//         card.getBoundingClientRect().top
//         < trigger
//       ) {
//         setTimeout(() => {

//           card.classList.add('show')
//         }, index * 120)
//       }else {
//         card.classList.remove('show')
//       }
//     })
//   }

//   window.addEventListener(
//     'scroll',
//     revealServices
//   )

//   window.addEventListener(
//     'load',
//     revealServices
//   )
// })()

/* ================= COMMON REVEAL ANIMATION ================= */

// ;(function () {
//   const revealItems =
//   document.querySelectorAll('.reveal-up')

//   /* INITIAL */

//   revealItems.forEach((item) => {

//     item.style.opacity = '0'

//     item.style.transform =
//       'translateY(80px)'

//     item.style.transition =
//       'all 1s ease'
//   })

//   /* REVEAL */

//   function revealOnScroll () {
//     const trigger =
//     window.innerHeight * 0.88

//     revealItems.forEach((item, index) => {

//       const itemTop =
//       item.getBoundingClientRect().top

//       if (itemTop < trigger) {
//         setTimeout(() => {

//           item.style.opacity = '1'

//           item.style.transform =
//             'translateY(0px)'
//         }, index * 120)
//       }else {
//         item.style.opacity = '0'

//         item.style.transform =
//           'translateY(80px)'
//       }
//     })
//   }

//   /* EVENTS */

//   window.addEventListener(
//     'scroll',
//     revealOnScroll
//   )

//   window.addEventListener(
//     'load',
//     revealOnScroll
//   )
// })()

/* ================= WHY SECTION ANIMATION ================= */

;(function () {
  const whyTop =
  document.querySelector('.why-top-reveal')

  const bigImage =
  document.querySelector('.why-big-image')

  const smallImages =
  document.querySelectorAll('.why-small-image')

  const whyCards =
  document.querySelectorAll('.why-card-reveal')

  function revealWhySection () {
    const trigger =
    window.innerHeight * 0.88

    /* TOP */

    if (whyTop) {
      if (
        whyTop.getBoundingClientRect().top
        < trigger
      ) {
        whyTop.classList.add('show')
      }else {
        whyTop.classList.remove('show')
      }
    }

    /* BIG IMAGE */

    if (bigImage) {
      if (
        bigImage.getBoundingClientRect().top
        < trigger
      ) {
        bigImage.classList.add('show')
      }else {
        bigImage.classList.remove('show')
      }
    }

    /* SMALL IMAGES */

    smallImages.forEach((img, index) => {

      if (
        img.getBoundingClientRect().top
        < trigger
      ) {
        setTimeout(() => {

          img.classList.add('show')
        }, index * 120)
      }else {
        img.classList.remove('show')
      }
    })

    /* CARDS */

    whyCards.forEach((card, index) => {

      if (
        card.getBoundingClientRect().top
        < trigger
      ) {
        setTimeout(() => {

          card.classList.add('show')
        }, index * 120)
      }else {
        card.classList.remove('show')
      }
    })
  }

  window.addEventListener(
    'scroll',
    revealWhySection
  )

  window.addEventListener(
    'load',
    revealWhySection
  )
})()

/* ================================
         blog.php
====================================*/ /* Blog Filter */
document.addEventListener('DOMContentLoaded', function () {

  /* Reusable Filter Function */
  function initFilter (buttonSelector, itemSelector) {
    const filterButtons = document.querySelectorAll(buttonSelector)
    const filterItems = document.querySelectorAll(itemSelector)

    // Exit if elements do not exist
    if (!filterButtons.length || !filterItems.length) return

    filterButtons.forEach(button => {
      button.addEventListener('click', function () {
        const filter = this.getAttribute('data-filter')

        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'))

        // Add active class to clicked button
        this.classList.add('active')

        // Show/Hide items
        filterItems.forEach(item => {
          const category = item.getAttribute('data-category')

          if (filter === 'all' || category === filter) {
            item.classList.remove('d-none')
          } else {
            item.classList.add('d-none')
          }
        })
      })
    })
  }

  /* Blog Section Filter */
  initFilter('.blog-filter-btn', '.blog-item')

  /* Portfolio Section Filter */
  initFilter('.portfolio-filter-btn', '.portfolio-item')
})

/* =====================
    3)  footer.php
=======================*/

window.addEventListener('load', function () {
  const imageCard =
  document.querySelector('.approach-image-card')

  const content =
  document.querySelector('.approach-content')

  const features =
  document.querySelectorAll('.approach-feature')

  function revealApproach () {
    const trigger =
    window.innerHeight * 0.95

    /* IMAGE */

    if (imageCard) {
      const imageTop =
      imageCard.getBoundingClientRect().top

      if (imageTop < trigger) {
        imageCard.classList.add('show')
      }else {
        imageCard.classList.remove('show')
      }
    }

    /* CONTENT */

    if (content) {
      const contentTop =
      content.getBoundingClientRect().top

      if (contentTop < trigger) {
        content.classList.add('show')
      }else {
        content.classList.remove('show')
      }
    }

    /* FEATURES */

    features.forEach((feature, index) => {

      const featureTop =
      feature.getBoundingClientRect().top

      if (featureTop < trigger) {
        setTimeout(() => {

          feature.classList.add('show')
        }, index * 200)
      }
    })
  }

  revealApproach()

  window.addEventListener(
    'scroll',
    revealApproach
  )
})

window.addEventListener('load', function () {
  const cards =
  document.querySelectorAll('.process-card')

  function revealCards () {
    const trigger =
    window.innerHeight * 0.88

    cards.forEach((card, index) => {

      const top =
      card.getBoundingClientRect().top

      const bottom =
      card.getBoundingClientRect().bottom

      if (
        top < trigger &&
        bottom > 0
      ) {
        setTimeout(() => {

          card.classList.add('show')
        }, index * 180)
      }else {
        card.classList.remove('show')
      }
    })
  }

  revealCards()

  window.addEventListener(
    'scroll',
    revealCards
  )
})

// ====================web devlopment-=====
;(function () {
  const cards =
  document.querySelectorAll('.project-card')

  if (!cards.length) return

  function revealCards () {
    const trigger =
    window.innerHeight * 0.88

    cards.forEach((card, index) => {

      const rect =
      card.getBoundingClientRect()

      if (
        rect.top < trigger &&
        rect.bottom > 0
      ) {
        setTimeout(() => {

          card.classList.add('show')
        }, index * 180)
      } else {
        card.classList.remove('show')
      }
    })
  }

  window.addEventListener(
    'load',
    revealCards
  )

  window.addEventListener(
    'scroll',
    revealCards
  )
})()

// =====================ui-ux===========
const strategyCards =
document.querySelectorAll(
  '.strategy88-card'
)

function revealCards () {
  const trigger =
  window.innerHeight * 0.88

  strategyCards.forEach((card, index) => {

    const top =
    card.getBoundingClientRect().top

    if (top < trigger) {
      setTimeout(() => {

        card.classList.add(
          'show'
        )
      }, index * 120)
    } else {
      card.classList.remove(
        'show'
      )
    }
  })
}

window.addEventListener(
  'load',
  revealCards
)

window.addEventListener(
  'scroll',
  revealCards
)

/* ================= ACTIVE CARD ================= */

const activateCard = selectedCard => {

  strategyCards.forEach(c => {

    c.classList.remove(
      'active'
    )
  })

  selectedCard.classList.add(
    'active'
  )
}

strategyCards.forEach(card => {

  card.addEventListener(
    'click',
    () => activateCard(card)
  )

  card.addEventListener(
    'mouseenter',
    () => activateCard(card)
  )
})
/* ================= SCROLL ANIMATION ================= */

const methodTop =
document.querySelector(
  '.method88-top'
)

const methodItems =
document.querySelectorAll(
  '.method88-item'
)

const methodLeft =
document.querySelector(
  '.method88-left'
)

const methodTools =
document.querySelectorAll(
  '.method88-tool'
)

function revealMethod () {
  const trigger =
  window.innerHeight * 0.88

  /* TOP */

  if (
    methodTop.getBoundingClientRect().top <
    trigger
  ) {
    methodTop.classList.add(
      'show'
    )
  } else {
    methodTop.classList.remove(
      'show'
    )
  }

  /* ITEMS */

  methodItems.forEach((item, index) => {

    if (
      item.getBoundingClientRect().top <
      trigger
    ) {
      setTimeout(() => {

        item.classList.add(
          'show'
        )
      }, index * 150)
    } else {
      item.classList.remove(
        'show'
      )
    }
  })

  /* LEFT */

  if (
    methodLeft.getBoundingClientRect().top <
    trigger
  ) {
    methodLeft.classList.add(
      'show'
    )
  } else {
    methodLeft.classList.remove(
      'show'
    )
  }

  /* TOOLS */

  methodTools.forEach((tool, index) => {

    if (
      tool.getBoundingClientRect().top <
      trigger
    ) {
      setTimeout(() => {

        tool.classList.add(
          'show'
        )
      }, index * 180)
    } else {
      tool.classList.remove(
        'show'
      )
    }
  })
}

window.addEventListener(
  'load',
  revealMethod
)

window.addEventListener(
  'scroll',
  revealMethod
)
// ======================it consulting===========
const fadeElements =
document.querySelectorAll(
  '.fade-up'
)

function revealFade () {
  const trigger =
  window.innerHeight * 0.88

  fadeElements.forEach((el, index) => {

    const top =
    el.getBoundingClientRect().top

    if (top < trigger) {
      setTimeout(() => {

        el.classList.add(
          'show'
        )
      }, index * 120)
    } else {
      el.classList.remove(
        'show'
      )
    }
  })
}

window.addEventListener(
  'load',
  revealFade
)

window.addEventListener(
  'scroll',
  revealFade
)
// =============================it-support================
// Premium scroll reveal using Intersection Observer
document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.cp-feature-card')

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target) // animate only once
      }
    })
  }, {
    threshold: 0.15
  })

  cards.forEach((card) => {
    observer.observe(card)
  })
})
// =========================topbar=====================
document.addEventListener('DOMContentLoaded', function () {
  const scrollTopBtn = document.getElementById('scScrollTop')

  // Show/hide scroll-to-top button
  window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
      scrollTopBtn.classList.add('show')
    } else {
      scrollTopBtn.classList.remove('show')
    }
  })

  // Smooth scroll to top
  scrollTopBtn.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  })
})
