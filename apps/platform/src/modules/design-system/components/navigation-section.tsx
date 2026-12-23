import { Fragment, useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@monorepo/ui/components/breadcrumb";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@monorepo/ui/components/pagination";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@monorepo/ui/components/tabs";

import { Example } from "./example";

const lastPage = 42;

export function NavigationSection() {
  return (
    <>
      <Example title="Tabs">
        <Tabs defaultValue="activity">
          <TabsList>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="files">Files</TabsTrigger>
          </TabsList>
          <TabsContent value="activity">Activity panel</TabsContent>
          <TabsContent value="files">Files panel</TabsContent>
        </Tabs>
      </Example>
      <Example title="Breadcrumb">
        <div className="flex max-w-sm flex-col gap-3">
          <SampleBreadcrumb label="Short path" page="Fix the login redirect" />
          <SampleBreadcrumb
            label="Long path"
            page="Review the onboarding copy for the workspace settings page"
          />
        </div>
      </Example>
      <Example title="Pagination">
        <SamplePagination />
      </Example>
    </>
  );
}

function SampleBreadcrumb({ label, page }: { label: string; page: string }) {
  return (
    <Breadcrumb aria-label={label}>
      <BreadcrumbList className="flex-nowrap">
        <BreadcrumbItem>
          <BreadcrumbLink href="#navigation">Tasks</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem className="min-w-0">
          <BreadcrumbPage className="min-w-0">
            <span className="block truncate" title={page}>
              {page}
            </span>
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function SamplePagination() {
  const [current, setCurrent] = useState(20);
  const pages = [1, current - 1, current, current + 1, lastPage].filter(
    (page, index, all) => page >= 1 && page <= lastPage && all.indexOf(page) === index,
  );

  function linkTo(page: number) {
    return {
      href: "#navigation",
      onClick: (event: React.MouseEvent) => {
        event.preventDefault();
        setCurrent(Math.min(Math.max(page, 1), lastPage));
      },
    };
  }

  return (
    <Pagination className="justify-start">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious {...linkTo(current - 1)} />
        </PaginationItem>
        {pages.map((page, index) => (
          <Fragment key={page}>
            {index > 0 && page - (pages[index - 1] ?? page) > 1 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem
              className={
                page === current || page === 1 || page === lastPage ? undefined : "max-sm:hidden"
              }
            >
              <PaginationLink
                {...linkTo(page)}
                isActive={page === current}
                aria-label={`Go to page ${page}`}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          </Fragment>
        ))}
        <PaginationItem>
          <PaginationNext {...linkTo(current + 1)} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
