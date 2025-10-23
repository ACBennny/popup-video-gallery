/*********************************************
 * Functionalities of the popup video gallery
 * 
 * @author (Anyanwu Benedict Chukwuemeka)
 * @version (v0.01)
 *******************************************/


window.onload = () => 
{
    let grid_struct = ``;
    
    for(let v = 0; v < 6; v++)
    {
        const vId = v + 1;
        grid_struct += 
        `
            <div class="vid_static_card_base">
                <button type="button" class="vid_static_card_bdr" data-vid-id="${vId}">
                    <div class="vid_static_card_box">
                        <div class="vid_static_card_icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="vid_static_card_svg">
                                <path d="M21.409 9.353a2.998 2.998 0 0 1 0 5.294L8.597 21.614C6.534 22.737 4 21.277 4 18.968V5.033c0-2.31 2.534-3.769 4.597-2.648z" />
                            </svg>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" class="vid_static_card_svg">
                                <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/>
                            </svg>
                        </div>
                        <div class="vid_static_card_text">Video ${vId}</div>
                    </div>
                </button>
            </div>
        `;
    }

    document.body.insertAdjacentHTML(
        `afterbegin`,
        `
            <div class="vid_static_bdr">
                <div class="vid_static_box">
                    <div class="vid_static_title_box">
                        <h2 class="vid_static_title_text">Popup Video Gallery</h2>
                    </div>
                    <div class="vid_static_grid">${grid_struct}</div>
                </div>
            </div>
        `
    );

    
    const btnBdr = document.querySelectorAll(".vid_static_card_bdr");

    btnBdr.forEach((box) =>
    {
        box.addEventListener("click", (e) => 
        {
            if((e.target.closest(".vid_static_card_vid"))) return;

            const boxId = Number(box.getAttribute("data-vid-id")) || 1;

            if (box.classList.contains("fixed")) 
            {
                box.classList.replace("fixed", "active");

                setTimeout(() => 
                {
                    box.classList.remove("active", "rough");
                    box.style.removeProperty('--offset-top');
                    box.style.removeProperty('--offset-left');
                    box.style.removeProperty('--pos-top');
                    box.style.removeProperty('--pos-left');
                    box.querySelector(".vid_static_card_vid")?.remove();
                }, 10);
            }
            else
            {
                const rect = box.getBoundingClientRect();

                box.style.setProperty("--offset-left", `${rect.left}px`);
                box.style.setProperty("--offset-top", `${rect.top}px`);

                box.classList.add("active");

                box.addEventListener("transitionend", function hndlTrntEnd()
                {
                    box.removeEventListener("transitionend", hndlTrntEnd);
                    box.classList.replace("active", "fixed");
                    box.classList.add("rough")
                    
                    const vid = document.createElement("video");
                    vid.className = "vid_static_card_vid";
                    vid.src = `media/${boxId}.mp4`;
                    vid.preload = "metadata";
                    vid.autoplay = true;
                    vid.loop = true;
                    vid.controls = true;
                    vid.setAttribute("data-credits", "Pixabay");

                    box.insertAdjacentElement(`beforeend`, vid);
                });
            }
        });
    });
}
