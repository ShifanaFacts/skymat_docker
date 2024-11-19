// lib/barba.js
export const initBarba = () => {
    barba.init({
      transitions: [
        {
          name: 'slide',
          leave(data) {
            return new Promise((resolve) => {
              data.current.container.classList.add('slide-out');
              setTimeout(resolve, 500); // Duration of the transition
            });
          },
          enter(data) {
            return new Promise((resolve) => {
              data.next.container.classList.add('slide-in');
              setTimeout(resolve, 500); // Duration of the transition
            });
          },
        },
      ],
    });
  };
  