#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const themedPickersDir = path.join(__dirname, 'projects/jalali-date-picker/src/lib/themed-pickers');

// Get all theme directories
const themeDirs = fs.readdirSync(themedPickersDir).filter(file => {
  const fullPath = path.join(themedPickersDir, file);
  return fs.statSync(fullPath).isDirectory() && file !== 'node_modules';
});

console.log(`Found ${themeDirs.length} themed components to fix...`);

themeDirs.forEach(themeDir => {
  const componentFile = path.join(themedPickersDir, themeDir, `${themeDir}-date-picker.component.ts`);
  
  if (!fs.existsSync(componentFile)) {
    console.warn(`⚠️  Missing: ${componentFile}`);
    return;
  }

  let content = fs.readFileSync(componentFile, 'utf-8');
  let modified = false;

  // Fix 1: Change ViewEncapsulation.ShadowDom to ViewEncapsulation.None
  if (content.includes('ViewEncapsulation.ShadowDom')) {
    content = content.replace(/ViewEncapsulation\.ShadowDom/g, 'ViewEncapsulation.None');
    modified = true;
  }

  // Fix 2: Add ChangeDetectionStrategy.OnPush if not present
  if (!content.includes('ChangeDetectionStrategy')) {
    content = content.replace(
      /import \{ Component, ViewEncapsulation, Input, Output, EventEmitter, forwardRef \}/,
      'import { Component, ViewEncapsulation, Input, Output, EventEmitter, forwardRef, ChangeDetectionStrategy }'
    );
    modified = true;
  }

  // Fix 3: Add changeDetection to @Component decorator if not present
  if (!content.includes('changeDetection:')) {
    content = content.replace(
      /encapsulation: ViewEncapsulation\.None,/,
      'encapsulation: ViewEncapsulation.None,\n  changeDetection: ChangeDetectionStrategy.OnPush,'
    );
    modified = true;
  }

  // Fix 4: Add ControlValueAccessor implementation
  if (!content.includes('implements ControlValueAccessor')) {
    // Add import
    if (!content.includes('ControlValueAccessor')) {
      content = content.replace(
        /import \{ FormsModule, NG_VALUE_ACCESSOR \}/,
        'import { FormsModule, NG_VALUE_ACCESSOR, ControlValueAccessor }'
      );
    }

    // Add implements
    const componentClassMatch = content.match(/export class (\w+) \{/);
    if (componentClassMatch) {
      content = content.replace(
        `export class ${componentClassMatch[1]} {`,
        `export class ${componentClassMatch[1]} implements ControlValueAccessor {`
      );
    }

    // Add ControlValueAccessor methods before closing brace
    const cvaMethods = `
  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: any): void {
    if (value instanceof Date) {
      this.selectedDate = value;
    }
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    // Handle disabled state if needed
  }
`;

    content = content.replace(/\n\}\s*$/, `\n${cvaMethods}\n}`);
    modified = true;
  }

  if (modified) {
    fs.writeFileSync(componentFile, content, 'utf-8');
    console.log(`✅ Fixed: ${themeDir}`);
  } else {
    console.log(`⏭️  Already fixed: ${themeDir}`);
  }
});

console.log('\n✨ All themed components have been fixed!');
