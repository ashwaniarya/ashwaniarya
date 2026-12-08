import { EditorialAccentMark } from "@/app/components/layout/EditorialAccentMark";
import { MeshGlowBackdrop } from "@/app/components/layout/MeshGlowBackdrop";
import { HomepageHeroProfileImage } from "@/app/components/homepage/HomepageHeroProfileImage";
import { HeroScene } from "@/app/components/homepage/heroScene/HeroScene";
import { InteractiveLink } from "@/app/components/content/InteractiveLink";
import { homepageHeroCopyConfiguration } from "@/app/config/homepageConfiguration";
import { homepageSectionAnchorConfiguration } from "@/app/config/homepageSectionAnchorConfiguration";
import {
  editorialGradientTitlePolicy,
  homepageAnchoredSectionScrollMarginPolicy,
  homepageHeroPolicy,
  meshEditorialSurfacePolicy,
} from "@/app/constants/policy";
import { BodyText, Heading } from "@/design-system/tokens/Typography";

export function HeroSection() {
  return (
    <section
      id={homepageSectionAnchorConfiguration.homeSectionDomId}
      data-test="homepage-section"
      className={[
        homepageHeroPolicy.heroSectionSpacingClassName,
        homepageAnchoredSectionScrollMarginPolicy.scrollMarginTopClassName,
      ].join(" ")}
    >
      <div
        data-hero-scene-track
        className={homepageHeroPolicy.heroSceneTrackClassName}
      >
        <MeshGlowBackdrop
          backdrop={<HeroScene />}
          className={[
            meshEditorialSurfacePolicy.shellBaseClassName,
            meshEditorialSurfacePolicy.homepageMeshShellShadowClassName,
            meshEditorialSurfacePolicy.homepageHeroPaddingClassName,
            homepageHeroPolicy.heroSceneShellClassName,
          ].join(" ")}
        >
          <div data-hero-copy className={homepageHeroPolicy.heroCopyFadeClassName}>
            <div className={homepageHeroPolicy.heroImageWrapperClassName}>
              <HomepageHeroProfileImage />
            </div>
            <div className={homepageHeroPolicy.heroTitleStackClassName}>
              <EditorialAccentMark variant="horizontalTitle" />
              <div
                className={[
                  homepageHeroPolicy.heroTextContrastPanelClassName,
                  homepageHeroPolicy.heroTextWrapperClassName,
                  homepageHeroPolicy.heroTextAlignmentClassName,
                  homepageHeroPolicy.heroTextStackSpacingClassName,
                ].join(" ")}
              >
                <Heading
                  level="h1"
                  className={editorialGradientTitlePolicy.gradientTextClassName}
                >
                  {homepageHeroCopyConfiguration.headline}
                </Heading>
                {homepageHeroCopyConfiguration.descriptionLines.map(
                  (descriptionLine) => (
                    <BodyText
                      key={descriptionLine}
                      className="mx-auto max-w-prose text-textSecondary"
                    >
                      {descriptionLine}
                    </BodyText>
                  ),
                )}
              </div>
              <InteractiveLink
                variant="primary"
                href={`#${homepageSectionAnchorConfiguration.projectsSectionDomId}`}
              >
                View work
              </InteractiveLink>
            </div>
          </div>
        </MeshGlowBackdrop>
      </div>
    </section>
  );
}
