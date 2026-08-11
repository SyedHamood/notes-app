function Modal({ setShowModal }) {

    return (
        <>
            <div
                className="modal fade show d-block "
                tabIndex="-1"
                role="dialog"
            >
                <div className="modal-dialog ">
                    <div className="modal-content">

                        <div className="modal-header">
                            <h5 className="modal-title">
                                Success!
                            </h5>

                            <button
                                type="button"
                                className="btn-close"
                                onClick={() => setShowModal(false)}
                            ></button>
                        </div>

                        <div className="modal-body">
                            Note has been successfully submitted!
                        </div>

                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-info"
                                onClick={() => setShowModal(false)}
                            >
                                OK
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            <div className="modal-backdrop fade show"></div>
        </>
    );
}

export default Modal;