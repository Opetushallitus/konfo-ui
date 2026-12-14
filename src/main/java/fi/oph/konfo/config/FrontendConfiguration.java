package fi.oph.konfo.config;

import java.io.IOException;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.Resource;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.web.servlet.resource.PathResourceResolver;

/**
 * Palvelee frontendin staattiset tiedostot ja muille poluille index.html:n, jolloin reitityksen
 * hoitaa frontend (myös NotFound-sivun). Puuttuvat /assets-tiedostot palauttavat 404.
 */
@Configuration
public class FrontendConfiguration implements WebMvcConfigurer {

  @Override
  public void addResourceHandlers(ResourceHandlerRegistry registry) {
    registry
        .addResourceHandler("/**")
        .addResourceLocations("classpath:/resources/")
        .resourceChain(true)
        .addResolver(
            new PathResourceResolver() {
              @Override
              protected Resource getResource(String resourcePath, Resource location)
                  throws IOException {
                Resource resource = super.getResource(resourcePath, location);
                if (resource != null || resourcePath.startsWith("assets/")) {
                  return resource;
                }
                return super.getResource("index.html", location);
              }
            });
  }
}
