import { Check, ChevronsUpDown, Search } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import useFetch from "@/hooks/useFetch";

export const title = "No Results Variation";

const DropdownSearch = ({ getCategory, setGetCategory }) => {
  const [open, setOpen] = useState(false);

  let { category } = useFetch();

  const selectedCategoryName = category?.find(
    (c) => c._id === getCategory
  )?.categoryName;

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger asChild>
        <Button
          aria-expanded={open}
          className="w-[200px] justify-between"
          role="combobox"
          variant="outline"
        >
          {selectedCategoryName || "Select Category"}
          <ChevronsUpDown className="ml-2 size-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0">
        <Command>
          <CommandInput placeholder="Search category..." />
          <CommandList>
            <CommandEmpty>
              <div className="flex flex-col items-center gap-2 p-4 text-center">
                <Search className="size-8 text-muted-foreground" />
                <div>
                  <p className="font-medium text-sm">No results</p>
                  <p className="text-muted-foreground text-xs">
                    Try a different search term
                  </p>
                </div>
              </div>
            </CommandEmpty>
            <CommandGroup>
              {category?.map((option) => (
                <CommandItem
                  key={option._id}
                  onSelect={() => {
                    setGetCategory(
                      option._id === getCategory ? "" : option._id
                    );
                    setOpen(false);
                  }}
                  value={option.categoryName}
                >
                  <Check
                    className={cn(
                      "mr-2 size-4",
                      getCategory === option._id ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {option.categoryName}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default DropdownSearch;
