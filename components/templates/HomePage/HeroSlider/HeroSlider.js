import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import styles from "./Slider.module.css";

export default function HeroSlider() {
  return (
    <Swiper loop={true} autoplay={{ delay: 3000 }} navigation={true} modules={[Navigation, Autoplay]} className={`${styles.swiper} overlay-bottom`}>
      <SwiperSlide className={`${styles.swiper_slide}`} style={{ backgroundImage: "url('/images/carousel-1.jpg')" }}>
        <div className={`${styles.slider_caption} text-white d-flex flex-column  align-items-center justify-content-center`}>
          <h4 className={`fw-medium m-0 text-capitalize ${styles.swiper_slide_text}`}>we have been serving</h4>
          <h3 className={`display-1 m-0 fw-bold text-uppercase ${styles.swiper_slide_title} text-white`}>coffee</h3>
          <p className={`${styles.swiper_slide_subtitle}`}>* since 1950 *</p>
        </div>
      </SwiperSlide>

      <SwiperSlide className={`${styles.swiper_slide}`} style={{ backgroundImage: "url('/images/carousel-2.jpg')" }}>
        <div className={`${styles.slider_caption} text-white d-flex flex-column  align-items-center justify-content-center`}>
          <h4 className={`fw-medium m-0 text-capitalize ${styles.swiper_slide_text}`}>we have been serving</h4>
          <h3 className={`display-1 m-0 fw-bold text-uppercase ${styles.swiper_slide_title} text-white`}>coffee</h3>
          <p className={`${styles.swiper_slide_subtitle}`}>* since 1950 *</p>
        </div>
      </SwiperSlide>

      <SwiperSlide className={`${styles.swiper_slide}`} style={{ backgroundImage: "url('/images/carousel-1.jpg')" }}>
        <div className={`${styles.slider_caption} text-white d-flex flex-column  align-items-center justify-content-center`}>
          <h4 className={`fw-medium m-0 text-capitalize ${styles.swiper_slide_text}`}>we have been serving</h4>
          <h3 className={`display-1 m-0 fw-bold text-uppercase ${styles.swiper_slide_title} text-white`}>coffee</h3>
          <p className={`${styles.swiper_slide_subtitle}`}>* since 1950 *</p>
        </div>
      </SwiperSlide>
    </Swiper>
  );
}
