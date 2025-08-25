console.log("Bienvenido a la clika");

/**
 * Array de objetos que representan las tarjetas de lugares.
 * @type {Array<{name: string, image: string, description: string}>}
 */
const cards = [
    {
        name: "a",
        image: "https://th.bing.com/th/id/R.6149d8b9b80d8db1801a87bbd152865e?rik=j5FzJKcg7QGrHA&riu=http%3a%2f%2fwww.dumpaday.com%2fwp-content%2fuploads%2f2017%2f01%2frandom-pictures-109.jpg&ehk=HfmMsSc0H%2f3ldEQNZhnaDTN2LVFZyRuKDHzGd8JXHpw%3d&risl=&pid=ImgRaw&r=0",
        description: "a"
    },
    {
        name: "aaa",
        image: "https://tse3.mm.bing.net/th/id/OIP.bRW1Mc06I8kjptmrLL6QqQAAAA?rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "aaa"
    },
    {
        name: "aa",
        image: "https://tse2.mm.bing.net/th/id/OIP.j9_MMVSZXUjcWjUjggNzdQHaEo?rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "a"
    },
];

// Selección de elementos importantes del DOM para manipulación posterior
const travelerProfileAddPlaceBtn = document.querySelector(".traveler-profile__add-place-btn");
const travelerProfilName = document.querySelector(".traveler-profile__name");
const travelerProfileDetails = document.querySelector(".traveler-profile__details");
const travelporfilebio = document.querySelector(".traveler-profile__bio");
const placesGalleryList = document.querySelector(".places-gallery__list");
const buttonEdit = document.querySelector(".traveler-profile__edit-btn");
const porfileName = document.querySelector("#porfile-title");
const porfiledescription = document.querySelector("#porfile-description");

const modalEditProfile = document.querySelector("#modal-edit-profile");
const modalImageView = document.querySelector("#modal-image-view");
const ModalNewPlace = document.querySelector("#modal-new-place");
const modalClose = Array.from(document.querySelectorAll(".modal__close"));
const modalforms = Array.from(document.querySelectorAll(".modal__form"));

/**
 * Crea una tarjeta de lugar y la agrega a la galería.
 */
const createCard = (card) => {
    // Clona el template para crear un nuevo elemento tarjeta
    const templatePlaceCard =
        document.querySelector("#template-place-card")
            .content.cloneNode(true);

    const placeCardImage = templatePlaceCard.querySelector(".place-card__image");
    const placeCardTitle = templatePlaceCard.querySelector(".place-card__title");

    // Asigna imagen y descripción a la tarjeta
    placeCardImage.src = card.image;
    placeCardImage.alt = card.description;
    placeCardTitle.textContent = card.name;

    // Evento para mostrar el modal con la imagen ampliada al hacer click
    placeCardImage.addEventListener("click", () => {
        modalImageView.classList.toggle("modal_is-opened");
        const modalImage = modalImageView.querySelector(".modal__image");
        const modalCaption = modalImageView.querySelector(".modal__caption");
        modalImage.src = placeCardImage.src;
        modalImage.alt = placeCardImage.alt;
        modalCaption.textContent = placeCardTitle.textContent; // El título de la tarjeta
    });

    // Botón para eliminar la tarjeta
    const placeCardDeleteButton = templatePlaceCard.querySelector(
        ".place-card__delete-button"
    );
    placeCardDeleteButton.addEventListener("click", (evt) => {
        console.log(evt);
        evt.target.closest(".place-card").remove();
    });

    // Botón para dar "like" y alternar su estado visual
    const placeCardLikeButton = templatePlaceCard.querySelector(
        ".place-card__like-button"
    );
    placeCardLikeButton.addEventListener("click", () => {
        console.log("Me encorazona");
        placeCardLikeButton.classList.toggle("place-card__like-button_is-active");
    });

    // Agrega la tarjeta creada a la lista en el DOM
    placesGalleryList.appendChild(templatePlaceCard);
}

// Abre el modal para agregar un nuevo lugar
travelerProfileAddPlaceBtn.addEventListener("click", () => {
    ModalNewPlace.classList.toggle("modal_is-opened");
});

// Cierra modales al hacer click en botón de cerrar
modalClose.forEach((modalCloseButton) => {
    try {
        modalCloseButton.addEventListener("click", (evt) => {
            let modal = evt.target.closest(".modal");
            modal.classList.toggle("modal_is-opened");
            console.log(modal);
        });
    } catch (error) {
        console.log('Error cerrando modal:', error);
    }
});

/**
 * Valida que al menos un input en el formulario no sea válido.
 * True si hay inputs inválidos, false si todos son válidos.
 */
const validButton = (modalinputs) => {
    return Array.from(modalinputs).some((InputElement) => {
        return !InputElement.validity.valid;
    });
}

// Configura validaciones en tiempo real en los formularios modales
modalforms.forEach((modalform) => {
    const modalInputs = modalform.querySelectorAll(".modal__input");
    const modalbutton = modalform.querySelector('.modal__button');
    modalbutton.disabled = validButton(modalInputs);
    modalInputs.forEach((modalInput) => {
        modalInput.addEventListener("input", () => {
            modalbutton.disabled = validButton(modalInputs);
            const modalerror = modalform.querySelector('#' + modalInput.id + "-error")
            if (!modalInput.validity.valid) {
                modalerror.textContent = 'Error';
                modalerror.classList.add("modal__error_visible");
            } else {
                modalerror.textContent = '';
                modalerror.classList.remove("modal__error_visible");
            }
        });
    });
});

// Maneja el envío del formulario para agregar un nuevo lugar
ModalNewPlace.addEventListener("submit", (evt) => {
    evt.preventDefault();
    const tempCard = {};
    const modalForm = ModalNewPlace.querySelector(".modal__form");
    const modalInputs = Array.from(modalForm.querySelectorAll(".modal__input"));
    // Recoge los valores de inputs en un objeto
    modalInputs.forEach((modalInput) => {
        tempCard[modalInput.name] = modalInput.value;
    });
    console.log(tempCard);
    createCard(tempCard);
});

// Crea las tarjetas iniciales en la galería desde 'cards' array
cards.forEach((card) => {
    createCard(card);
});

// Abre el modal de edición de perfil y llena inputs con datos actuales
buttonEdit.addEventListener("click", () => {
    porfileName.value = travelerProfilName.textContent;
    porfiledescription.value = travelporfilebio.textContent;
    modalEditProfile.classList.toggle("modal_is-opened");
});

// Maneja el envío del formulario de edición de perfil
modalEditProfile.addEventListener('submit', (event) => {
    event.preventDefault();
    // Actualiza DOM con valores editados
    travelerProfilName.innerHTML = porfileName.value;
    travelporfilebio.innerHTML = porfiledescription.value;
    modalEditProfile.classList.toggle("modal_is-opened");
});
