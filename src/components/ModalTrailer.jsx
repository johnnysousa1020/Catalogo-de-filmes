import React from "react";
import Modal from "react-modal";

Modal.setAppElement("#root")

const ModalTrailer = ({ isOpen, onClose, trailerKey }) => {
    return(
        <Modal
        isOpen={isOpen}
        onRequestClose={onClose}
        contentLabel="Trailer"
        className="modal"
        overlayClassName="overlay"
        >
        <button onClick={onClose} className="close-btn">X</button>
        {trailerKey ? (
            <iframe 
            width="100%"
            height="400"
            src={`https://www.youtube.com/embed/${trailerKey}`} 
            title="Trailer"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; 
            encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            ></iframe>
        ):(
            <p>Trailer não disponivel</p>
        )}
        </Modal>
    )
}

export default ModalTrailer;