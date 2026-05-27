<?php include 'includes/header.php'; ?>
<?php include 'includes/menu.php'; ?>
<!-- Insights & Innovation Section -->
<div class="abc">
    <section class="career-hero-section py-5">
        <div class="container-fluid">
            <!-- Header -->
            <div class="career-hero-header text-center">
                <span class="career-badge">Our Blog</span>

                <h2 class="career-title heading">
                    Insights &amp; Innovation
                </h2>

                <p class="career-subtitle para">
                    Stay updated with the latest trends, best practices, and insights in technology and<br>
                    digital transformation.
                </p>
            </div>

            <!-- Featured Blog Card -->
            <div class="insights-feature-card">
                <div class="row g-0 align-items-stretch">
                    <!-- Left Image -->
                    <div class="col-12 col-lg-7">
                        <div class="insights-feature-image h-100">
                            <img
                                src="assets/img/blog-details/blog1.png"
                                alt="The Rise of Quantum Computing in Enterprise">
                        </div>
                    </div>

                    <!-- Right Content -->
                    <div class="col-12 col-lg-5">
                        <div class="insights-feature-content h-100">
                            <!-- Meta -->
                            <div class="d-flex align-items-center gap-2 mb-3 flex-wrap">
                                <span class="insights-category-badge">COMPUTING</span>
                                <span class="insights-read-time">12 Min Read</span>
                            </div>

                            <!-- Title -->
                            <h3 class="insights-feature-title ">
                                The Rise of Quantum Computing in Enterprise
                            </h3>

                            <!-- Description -->
                            <p class="insights-feature-description ">
                                Quantum mechanics is no longer just theoretical. We explore how Fortune
                                500 companies are integrating quantum-resistant cryptography and parallel
                                processing into their core infrastructure today.
                            </p>

                            <!-- Link -->
                            <a href="blog1.php" class="insights-read-link">
                                Read Full Insight
                                <i class="fas fa-arrow-right ms-1"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>


    <!-- Filter Buttons -->
    <div class="blog-filter-wrapper py-3">
        <div class="container">
            <div class="d-flex flex-wrap gap-2">
                <button class="blog-filter-btn active" data-filter="all">
                    All Posts
                </button>

              

                <button class="blog-filter-btn" data-filter="ai">
                    AI Automation
                </button>

                <button class="blog-filter-btn" data-filter="web">
                    Web Development
                </button>
            </div>
        </div>
    </div>

    <section class="why-join-section py-5">
        <div class="container">
            <!-- Heading -->
            <div class="text-center mb-4">
                <h2 class="why-join-title heading">Latest Insights & Articles</h2>
            </div>

            <div class="row g-4">
                <div class="col-12 col-md-6 col-lg-4 blog-item" data-category="web">
                    <div class="join-card h-100">
                        <span class="blog-category-badge">Web Development</span>

                        <img
                            src="assets/img/blog-details/blog2.png"
                            alt="Mobile App Performance Optimization Tips"
                            class="join-card-img" />

                            <div class="join-card-body">
                            <h3 class="join-card-title">
                                UI/UX Design Trends for 2026
                            </h3>

                            <p class="join-card-text">
                                Explore the latest design trends shaping user
                                experiences in digital products this year.
                            </p>

                          

                            <a href="ui_blog.php" class="blog-read-more">
                                Read More
                                <i class="fas fa-arrow-right ms-1"></i>
                            </a>
                        </div>
                    </div>
                </div>


                <div class="col-12 col-md-6 col-lg-4 blog-item" data-category="web">
                    <div class="join-card h-100">
                        <span class="blog-category-badge">Web Development</span>

                        <img
                            src="assets/img/blog-details/blog3.png"
                            alt="Modern Web Development Frameworks Compared"
                            class="join-card-img" />

                        <div class="join-card-body">
                            <h3 class="join-card-title">
                                Modern Web Development Frameworks Compared
                            </h3>

                            <p class="join-card-text">
                                An in-depth comparison of React, Vue, and Angular
                                for building modern web applications.
                            </p>

                           

                            <a href="modern-web-blog.php" class="blog-read-more">
                                Read More
                                <i class="fas fa-arrow-right ms-1"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <!-- Card 4 -->
                <div class="col-12 col-md-6 col-lg-4 blog-item" data-category="web">
                    <div class="join-card h-100">
                        <span class="blog-category-badge">Web Development</span>

                        <img
                            src="assets/img/blog-details/blog4.png"
                            alt="UI/UX Design Trends for 2026"
                            class="join-card-img" />

                        
                        <div class="join-card-body">
                            <h3 class="join-card-title">
                                Mobile App Performance Optimization Tips
                            </h3>

                            <p class="join-card-text">
                                Practical strategies to improve app performance and
                                deliver better user experiences on mobile devices.
                            </p>
                            <a href="mobile-blog.php" class="blog-read-more">
                                Read More
                                <i class="fas fa-arrow-right ms-1"></i>
                            </a>
                        </div>
                    </div>
                </div>
                <div class="col-12 col-md-6 col-lg-4 blog-item" data-category="ai">
                    <div class="join-card h-100">
                        <span class="blog-category-badge">AI Automation</span>

                        <img
                            src="assets/img/blog-details/blog5.png"
                            alt="Machine Learning in Production: Best Practices"
                            class="join-card-img" />

                        <div class="join-card-body">
                            <h3 class="join-card-title">
                                Machine Learning in Production: Best Practices
                            </h3>

                            <p class="join-card-text">
                                Learn how to deploy and maintain ML models in
                                production environments reliably and efficiently.
                            </p>

                        

                            <a href="ml-blog.php" class="blog-read-more">
                                Read More
                                <i class="fas fa-arrow-right ms-1"></i>
                            </a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>
</div>


<section class="subscribe-section py-5">
    <div class="container">
        <div class="subscribe-box">
            <div class="row justify-content-center">
                <div class="col-12 col-lg-8 text-center">
                    <!-- Heading -->
                    <h2 class="subscribe-title heading">Stay Ahead of the Curve</h2>

                    <!-- Description -->
                    <p class="subscribe-description">
                        Join over 50,000 technology leaders receiving our
                        bi-weekly digest on the
                        future of architectural computing.
                    </p>

                    <!-- Form -->
                    <form class="subscribe-form">
                        <div class="row g-2 justify-content-center">
                            <div class="col-12 col-sm-auto">
                             
                        </div>
                    </form>

                    <!-- Footer Text -->
                    <p class="subscribe-note mb-0">
                        NO SPAM. UNSUBSCRIBE ANYTIME. VIEW OUR PRIVACY POLICY.
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>
<?php include 'includes/footer.php'; ?>