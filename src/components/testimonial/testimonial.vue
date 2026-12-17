<template>
  <!-- Testimonial Section Three -->
  <section
    class="ft3-testimonial-section-three"
    style="background-image:url(../../assets/images/background/7.jpg)"
  >
    <div class="auto-container">
      <div class="single-item-carousel owl-carousel owl-theme">
        <!-- Testimonial Block Three -->
        <div class="ft3-testimonial-block-three">
          <div class="inner-box">
            <div class="clearfix">
              <div class="content-column col-lg-6 col-md-12 col-sm-12">
                <div class="inner-column">
                  <div
                    class="pattern-layer"
                    style="background-image:url(../../assets/images/background/8.jpg)"
                  ></div>
                  <div class="quote flaticon-quote-1"></div>
                  <div class="title">Client’s Review</div>
                  <div class="rating">
                    <span class="fa fa-star"></span>
                    <span class="fa fa-star"></span>
                    <span class="fa fa-star"></span>
                    <span class="fa fa-star"></span>
                    <span class="fa fa-star"></span>
                  </div>
                  <div class="text">
                    “We have completed many projects as shown in some of the
                    pictures above, ranging from to railways, roadworks, culture
                    projects through to bridges, balconies safety railings. Our
                    involve ment ranges from providing transpor”
                  </div>
                  <div class="author">
                    Lucy Davies
                    <span>Head of Supply Chain, Pharma Company</span>
                  </div>
                </div>
              </div>

              <div class="image-column col-lg-6 col-md-12 col-sm-12">
                <div class="inner-column">
                  <div class="image">
                    <img
                      src="../../assets/images/resource/testimonial.jpg"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Testimonial Block Three -->
        <div class="ft3-testimonial-block-three">
          <div class="inner-box">
            <div class="clearfix">
              <div class="content-column col-lg-6 col-md-12 col-sm-12">
                <div class="inner-column">
                  <div
                    class="pattern-layer"
                    style="background-image:url(../../assets/images/background/8.jpg)"
                  ></div>
                  <div class="quote flaticon-quote-1"></div>
                  <div class="title">Client’s Review</div>
                  <div class="rating">
                    <span class="fa fa-star"></span>
                    <span class="fa fa-star"></span>
                    <span class="fa fa-star"></span>
                    <span class="fa fa-star"></span>
                    <span class="fa fa-star"></span>
                  </div>
                  <div class="text">
                    “We have completed many projects as shown in some of the
                    pictures above, ranging from to railways, roadworks, culture
                    projects through to bridges, balconies safety railings. Our
                    involve ment ranges from providing transpor”
                  </div>
                  <div class="author">
                    Lucy Davies
                    <span>Head of Supply Chain, Pharma Company</span>
                  </div>
                </div>
              </div>

              <div class="image-column col-lg-6 col-md-12 col-sm-12">
                <div class="inner-column">
                  <div class="image">
                    <img
                      src="../../assets/images/resource/testimonial.jpg"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Testimonial Block Three -->
        <div class="ft3-testimonial-block-three">
          <div class="inner-box">
            <div class="clearfix">
              <div class="content-column col-lg-6 col-md-12 col-sm-12">
                <div class="inner-column">
                  <div
                    class="pattern-layer"
                    style="background-image:url(../../assets/images/background/8.jpg)"
                  ></div>
                  <div class="quote flaticon-quote-1"></div>
                  <div class="title">Client’s Review</div>
                  <div class="rating">
                    <span class="fa fa-star"></span>
                    <span class="fa fa-star"></span>
                    <span class="fa fa-star"></span>
                    <span class="fa fa-star"></span>
                    <span class="fa fa-star"></span>
                  </div>
                  <div class="text">
                    “We have completed many projects as shown in some of the
                    pictures above, ranging from to railways, roadworks, culture
                    projects through to bridges, balconies safety railings. Our
                    involve ment ranges from providing transpor”
                  </div>
                  <div class="author">
                    Lucy Davies
                    <span>Head of Supply Chain, Pharma Company</span>
                  </div>
                </div>
              </div>

              <div class="image-column col-lg-6 col-md-12 col-sm-12">
                <div class="inner-column">
                  <div class="image">
                    <img
                      src="../../assets/images/resource/testimonial.jpg"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  <!-- End Testimonial Section Three -->
</template>

<script>
import $ from "jquery";
export default {
  data() {
    return {};
  },
  mounted() {
    if ($(".testimonial-carousel").length) {
      $(".testimonial-carousel").owlCarousel({
        loop: true,
        margin: 30,
        nav: true,
        //autoplayHoverPause: true, // Stops autoplay
        smartSpeed: 500,
        autoplay: 6000,
        navText: [
          '<span class="fa fa-angle-left"></span>',
          '<span class="fa fa-angle-right"></span>',
        ],
        responsive: {
          0: {
            items: 1,
          },
          500: {
            items: 1,
          },
          600: {
            items: 1,
          },
          800: {
            items: 2,
          },
          1024: {
            items: 3,
          },
          1200: {
            items: 3,
          },
        },
      });
    }
  },
};
</script>
