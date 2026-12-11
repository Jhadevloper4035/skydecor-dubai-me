"use client";

import { useRef } from "react";
import { loadScript } from "@/lib/loadScript";

export default function IntroVideo() {
    const openingVideo = useRef(false);

    async function openVideo(event) {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (openingVideo.current) return;

        const link = event.currentTarget;
        openingVideo.current = true;
        try {
            await loadScript("/assets/js/jquery-3.7.1.min.js");
            await loadScript("/assets/js/jquery.magnific-popup.min.js");
            if (!link.isConnected) return;
            window.jQuery.magnificPopup.open({
                items: { src: link.href },
                type: "iframe",
                mainClass: "mfp-fade",
                removalDelay: 160,
                preloader: false,
                fixedContentPos: true,
            });
        } catch (error) {
            console.error("Unable to open video popup:", error);
            if (link.isConnected) window.location.assign(link.href);
        } finally {
            openingVideo.current = false;
        }
    }

    return (
        <section className="intro-video-box sd-home-video">
            <div className="container-fluid">
                <div className="row no-gutters">
                    <div className="col-lg-12">
                        <div className="intro-video wow fadeInUp" data-wow-delay="0.2s">

                            {/* Intro Image */}
                            <div className="intro-video-image">
                                <figure>
                                    <img src="/images/banners/banner3.webp" alt="" loading="lazy" decoding="async" />
                                </figure>
                            </div>

                            {/* Video Play Button */}
                            <div className="video-play-button">

                                <a
                                    href="https://www.youtube.com/watch?v=p_pyRDeVT4k"
                                    className="popup-video"
                                    data-cursor-text="Play"
                                    onClick={openVideo}
                                >
                                    Play
                                </a>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
