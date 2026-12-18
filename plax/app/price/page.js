"use client";
import PlaxLayout from "@/layouts/PlaxLayout";
import Link from "next/link";
const page = () => {
  return (
    <PlaxLayout bg={false}>
      {/* banner */}
      <div className="mil-banner mil-banner-inner mil-dissolve">
        <div className="container">
          <div className="row align-items-center justify-content-center">
            <div className="col-xl-8">
              <div className="mil-banner-text mil-text-center">
                <div className="mil-text-m mil-mb-20">Banking &amp; Investment</div>
                <h1 className="mil-mb-60">
                  Banking Solutions Built for Growth &amp; Investment
                </h1>
                <p className="mil-text-m mil-soft mil-mb-60 mil-up">
                  Manage your finances, grow your wealth, and invest with
                  confidence. Plax combines everyday banking with powerful
                  investment tools in one secure platform.
                </p>
                <ul className="mil-breadcrumbs mil-pub-info mil-center">
                  <li>
                    <Link href="home">Home</Link>
                  </li>
                  <li>
                    <Link href="price">Solutions</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* banner end */}
      {/* intro */}
      <div className="mil-features mil-p-0-130">
        <div className="container">
          <div className="row justify-content-center mil-text-center">
            <div className="col-xl-8 mil-mb-80">
              <h2 className="mil-mb-30 mil-up">All-in-one Banking &amp; Investment</h2>
              <p className="mil-text-m mil-soft mil-mb-60 mil-up">
                From personal and business accounts to stocks, bonds, and
                portfolio management, Plax gives you the tools to bank smarter
                and invest for the future.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* intro end */}
      {/* banking solutions */}
      <div className="mil-features mil-p-160-130">
        <div className="container">
          <div className="row justify-content-center mil-text-center mil-mb-80">
            <div className="col-xl-8">
              <h2 className="mil-mb-30 mil-up">Business Banking Solutions</h2>
              <p className="mil-text-m mil-soft mil-up">
                Tailored accounts, payment processing, and cash management for
                businesses of every size.
              </p>
            </div>
          </div>
          <div className="row">
            <div className="col-xl-4 col-md-6 mil-mb-60">
              <div className="mil-icon-box mil-with-bg mil-center mil-up mil-p-40">
                <h5 className="mil-mb-20 mil-up">Business Checking</h5>
                <p className="mil-text-s mil-soft mil-up">
                  No-fee business checking with unlimited transactions and
                  integrated invoicing.
                </p>
              </div>
            </div>
            <div className="col-xl-4 col-md-6 mil-mb-60">
              <div className="mil-icon-box mil-with-bg mil-center mil-up mil-p-40">
                <h5 className="mil-mb-20 mil-up">Merchant Services</h5>
                <p className="mil-text-s mil-soft mil-up">
                  Accept card and digital payments fast with competitive rates
                  and next-day settlement.
                </p>
              </div>
            </div>
            <div className="col-xl-4 col-md-6 mil-mb-60">
              <div className="mil-icon-box mil-with-bg mil-center mil-up mil-p-40">
                <h5 className="mil-mb-20 mil-up">Business Loans</h5>
                <p className="mil-text-s mil-soft mil-up">
                  Flexible financing and credit lines to scale your operations
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* banking solutions end */}
      {/* investment */}
      <div className="mil-cta mil-up mil-bg-1">
        <div className="container">
          <div className="row justify-content-center align-items-center">
            <div className="col-xl-6 mil-mb-80-adaptive-30">
              <h2 className="mil-up mil-light mil-mb-30">Grow Your Wealth with Confidence</h2>
              <p className="mil-text-m mil-light mil-mb-60 mil-up">
                Invest in stocks, ETFs, bonds, and crypto with low fees,
                real-time data, and expert-curated portfolios.
              </p>
              <ul className="mil-list-2 mil-type-2 mil-mb-60">
                <li>
                  <div className="mil-up">
                    <h5 className="mil-mb-15 mil-up">Zero-Commission Trading</h5>
                    <p className="mil-text-m mil-light mil-soft">
                      Trade stocks and ETFs without commission fees.
                    </p>
                  </div>
                </li>
                <li>
                  <div className="mil-up">
                    <h5 className="mil-mb-15 mil-up">Retirement Accounts</h5>
                    <p className="mil-text-m mil-light mil-soft">
                      IRA and 401(k) rollover options to build your nest egg.
                    </p>
                  </div>
                </li>
                <li>
                  <div className="mil-up">
                    <h5 className="mil-mb-15 mil-up">Portfolio Insights</h5>
                    <p className="mil-text-m mil-light mil-soft">
                      Real-time analytics and automated rebalancing tools.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="col-xl-6 mil-mb-80 mil-up">
              <div className="mil-image-frame mil-up">
                <img src="img/home-2/5.png" alt="investment" className="mil-up" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* investment end */}
      {/* cta */}
      <div className="mil-cta mil-up mil-p-160-100">
        <div className="container">
          <div className="row justify-content-center mil-text-center">
            <div className="col-xl-8 mil-mb-60">
              <h2 className="mil-up mil-mb-30">Ready to Bank and Invest?</h2>
              <p className="mil-text-m mil-soft mil-mb-60 mil-up">
                Open your account in minutes and start managing your money and
                investments in one place.
              </p>
              <div className="mil-up">
                <Link href="/register" className="mil-btn mil-m mil-add-arrow mil-adaptive-right">
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* cta end */}
    </PlaxLayout>
  );
};
export default page;
