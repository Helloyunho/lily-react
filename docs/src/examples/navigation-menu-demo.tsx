import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '@/registry/ui/navigation-menu'

export default function NavigationMenuDemo () {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className='grid w-[280px] gap-1'>
              <li>
                <NavigationMenuLink href='/docs'>
                  <span className='font-medium'>Introduction</span>
                  <span className='text-xs leading-[1.5] text-(--text)/56'>Learn the structure of lily.</span>
                </NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink href='/docs/installation'>
                  <span className='font-medium'>Installation</span>
                  <span className='text-xs leading-[1.5] text-(--text)/56'>Add lily to your React app.</span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className='grid w-[280px] grid-cols-2 gap-1'>
              <li><NavigationMenuLink href='/docs/components/button'>Button</NavigationMenuLink></li>
              <li><NavigationMenuLink href='/docs/components/card'>Card</NavigationMenuLink></li>
              <li><NavigationMenuLink href='/docs/components/dialog'>Dialog</NavigationMenuLink></li>
              <li><NavigationMenuLink href='/docs/components/tabs'>Tabs</NavigationMenuLink></li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href='/docs'>Docs</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}
