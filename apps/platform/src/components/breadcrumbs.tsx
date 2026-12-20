import { Fragment } from "react";
import { z } from "zod";
import { Link, useMatches } from "@tanstack/react-router";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@monorepo/ui/components/breadcrumb";

type Crumb = {
  id: string;
  pathname: string;
  label: string;
};

const crumbContextSchema = z.object({ breadcrumb: z.string() });

export function Breadcrumbs() {
  const crumbs = useMatches({
    select: (matches) =>
      matches.flatMap((match, index): Array<Crumb> => {
        const parsed = crumbContextSchema.safeParse(match.context);

        if (!parsed.success) {
          return [];
        }

        const previous = crumbContextSchema.safeParse(matches[index - 1]?.context);

        if (previous.success && parsed.data.breadcrumb === previous.data.breadcrumb) {
          return [];
        }

        return [{ id: match.id, pathname: match.pathname, label: parsed.data.breadcrumb }];
      }),
  });

  if (crumbs.length === 0) {
    return null;
  }

  return (
    <Breadcrumb className="min-w-0">
      <BreadcrumbList className="flex-nowrap">
        {crumbs.map((crumb, index) => (
          <Fragment key={crumb.id}>
            {index > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem className="min-w-0 first:shrink-0">
              {index === crumbs.length - 1 ? (
                <BreadcrumbPage className="min-w-0">
                  <span className="block truncate" title={crumb.label}>
                    {crumb.label}
                  </span>
                </BreadcrumbPage>
              ) : (
                <BreadcrumbLink className="min-w-0" render={<Link to={crumb.pathname} search />}>
                  <span className="block truncate" title={crumb.label}>
                    {crumb.label}
                  </span>
                </BreadcrumbLink>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
